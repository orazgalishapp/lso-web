import Link from "next/link";
import { StarIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import type { SampleTutor } from "@/lib/tutors";
import { cn } from "@/lib/utils";
import { formatTenge } from "@/lib/format";

const avatarColors = ["bg-brand-soft text-brand-dark", "bg-sun-soft text-foreground", "bg-ai-soft text-ai"];

export function TutorCard({
  tutor,
  index,
  lang,
  dict,
  bookHref,
}: {
  tutor: SampleTutor;
  index: number;
  lang: Locale;
  dict: Dictionary;
  bookHref: string;
}) {
  return (
    <article className="flex flex-col rounded-3xl bg-background shadow-soft p-5">
      <div className="flex items-start gap-4">
        <div
          aria-hidden
          className={cn("grid size-14 shrink-0 place-items-center rounded-full text-xl font-semibold", avatarColors[index % 3])}
        >
          {tutor.name[0]}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-semibold">{tutor.name}</h3>
            <span className="rounded bg-muted px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
              {dict.common.sample}
            </span>
          </div>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
            <StarIcon className="size-3.5 fill-sun text-sun" />
            <span className="font-medium text-foreground">{tutor.rating.toFixed(1)}</span>· {tutor.lessons}{" "}
            {dict.tutors.lessons} · English {tutor.english}
          </p>
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-1.5 text-xs">
        {tutor.langs.map((l) => (
          <li key={l} className="rounded-full bg-brand-soft px-2.5 py-1 font-medium text-brand-dark">
            {dict.tutors.langs[l]}
          </li>
        ))}
        {tutor.tags[lang].map((t) => (
          <li key={t} className="rounded-full bg-muted px-2.5 py-1 text-muted-foreground">
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between gap-3 border-t pt-4">
        <p className="text-sm">
          <span className="text-lg font-semibold">
            {formatTenge(tutor.price)} {dict.common.currency}
          </span>{" "}
          <span className="text-muted-foreground">{dict.tutors.perLesson}</span>
        </p>
        <Link href={bookHref} className={buttonVariants({ size: "lg" })}>
          {dict.tutors.book}
        </Link>
      </div>
    </article>
  );
}
