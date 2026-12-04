"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2Icon, StarIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import type { LessonView } from "@/lib/live-lessons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Avatar } from "./my-lessons";
import { saveRating } from "./helpers";

type T = Dictionary["app"]["rate"];

/** Right after a live lesson: stars, quick tags, comment, «continue with this tutor?». */
export function RateLesson({ lesson, lang, t }: { lesson: LessonView; lang: Locale; t: T }) {
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [again, setAgain] = useState<boolean | null>(null);
  const [sent, setSent] = useState(false);
  const [complained, setComplained] = useState(false);

  const toggle = (tag: string) => setTags((cur) => (cur.includes(tag) ? cur.filter((x) => x !== tag) : [...cur, tag]));

  if (sent)
    return (
      <div className="mx-auto max-w-md py-12 text-center">
        <CheckCircle2Icon className="mx-auto size-14 text-mint" />
        <p className="mt-4 text-lg font-semibold">{t.thanks}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {again === false ? (
            <Link href={href(lang, "/tutors")} className={buttonVariants({ size: "lg" })}>
              {t.change}
            </Link>
          ) : (
            <Link href={href(lang, "/tutors")} className={buttonVariants({ size: "lg" })}>
              {t.bookAgain}
            </Link>
          )}
          <Link href={href(lang, "/app/lessons")} className={buttonVariants({ variant: "outline", size: "lg" })}>
            {t.myLessons}
          </Link>
          <Link href={href(lang, "/app")} className={buttonVariants({ variant: "ghost", size: "lg" })}>
            {t.home}
          </Link>
        </div>
      </div>
    );

  return (
    <div className="mx-auto max-w-lg">
      <div className="rounded-3xl bg-background p-6 shadow-soft sm:p-8">
        <div className="flex items-center gap-3">
          <Avatar name={lesson.tutor.name} className="size-12 text-lg" />
          <div>
            <p className="text-sm text-muted-foreground">{lesson.tutor.name}</p>
            <p className="font-semibold">{lesson.topic}</p>
          </div>
        </div>

        <h1 className="mt-6 text-2xl font-semibold">{t.title}</h1>
        <div className="mt-3 flex gap-1" onMouseLeave={() => setHover(0)} role="radiogroup">
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              role="radio"
              aria-checked={stars === i}
              aria-label={`${i}`}
              onMouseEnter={() => setHover(i)}
              onClick={() => setStars(i)}
              className="p-1 transition hover:scale-110"
            >
              <StarIcon
                className={cn("size-9", i <= (hover || stars) ? "fill-sun text-sun" : "text-muted-foreground/30")}
              />
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {t.tags.map((tag) => (
            <button
              key={tag}
              onClick={() => toggle(tag)}
              aria-pressed={tags.includes(tag)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm transition",
                tags.includes(tag) ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted",
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={t.comment}
          rows={3}
          className="mt-5 w-full resize-none rounded-2xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand/40"
        />

        <p className="mt-5 font-medium">{t.again}</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              onClick={() => setAgain(v)}
              aria-pressed={again === v}
              className={cn(
                "rounded-xl border px-3 py-2 text-sm font-medium transition",
                again === v ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted",
              )}
            >
              {v ? t.yes : t.no}
            </button>
          ))}
        </div>

        <button
          disabled={!stars}
          onClick={() => {
            saveRating(lesson.id, stars);
            setSent(true);
          }}
          className={cn(buttonVariants({ size: "xl" }), "mt-6 w-full")}
        >
          {t.send}
        </button>
      </div>

      <div className="mt-4 text-center">
        {complained ? (
          <p className="text-sm text-muted-foreground">{t.complainSent}</p>
        ) : (
          <button onClick={() => setComplained(true)} className="text-sm text-muted-foreground hover:text-destructive">
            {t.complain}
          </button>
        )}
      </div>
    </div>
  );
}
