"use client";

import { useState } from "react";
import Link from "next/link";
import { Gamepad2Icon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";

/** One free demo game without sign-up (landing page, «Попробовать игру»). */
export function DemoGame({ dict, signupHref }: { dict: Dictionary; signupHref: string }) {
  const g = dict.game;
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = step >= g.questions.length;
  const q = g.questions[Math.min(step, g.questions.length - 1)];

  const reset = () => {
    setStep(0);
    setPicked(null);
    setScore(0);
  };

  return (
    <Dialog onOpenChange={(open) => !open && reset()}>
      <DialogTrigger render={<Button variant="ai" size="xl" />}>
        <Gamepad2Icon />
        {dict.home.gamesTry}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{g.title}</DialogTitle>
          <DialogDescription>{g.subtitle}</DialogDescription>
        </DialogHeader>

        {done ? (
          <div className="space-y-5 py-2 text-center">
            <p className="text-sm text-muted-foreground">{g.result}</p>
            <p className="text-4xl font-semibold">
              {score} {g.of} {g.questions.length}
            </p>
            <div className="flex flex-col gap-2">
              <Link href={signupHref} className={cn(buttonVariants({ size: "xl" }))}>
                {g.signup}
              </Link>
              <Button variant="outline" size="xl" onClick={reset}>
                {g.again}
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex gap-1" aria-hidden>
              {g.questions.map((_, i) => (
                <span key={i} className={cn("h-1.5 flex-1 rounded-full", i <= step ? "bg-ai" : "bg-muted")} />
              ))}
            </div>
            <p className="rounded-xl bg-muted p-4 text-center text-lg font-medium">{q.sentence}</p>
            <div className="grid grid-cols-2 gap-2">
              {q.options.map((opt, i) => {
                const isAnswer = i === q.answer;
                const state =
                  picked === null ? "idle" : isAnswer ? "right" : picked === i ? "wrong" : "idle";
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => {
                      setPicked(i);
                      if (isAnswer) setScore((s) => s + 1);
                    }}
                    className={cn(
                      "rounded-xl border-2 px-3 py-3 font-medium transition-colors",
                      state === "idle" && "hover:border-ai",
                      state === "right" && "border-success bg-success/10 text-success",
                      state === "wrong" && "border-destructive bg-destructive/10 text-destructive",
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <div
                className={cn(
                  "space-y-3 rounded-xl p-4 text-sm",
                  picked === q.answer ? "bg-success/10" : "bg-warning/10",
                )}
              >
                <p className="font-semibold">{picked === q.answer ? g.correct : g.wrong}</p>
                <p className="text-muted-foreground">{q.why}</p>
                <Button
                  size="xl"
                  className="w-full"
                  onClick={() => {
                    setPicked(null);
                    setStep((s) => s + 1);
                  }}
                >
                  {g.next}
                </Button>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
