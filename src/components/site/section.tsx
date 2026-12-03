import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-16 sm:py-20", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

export function SectionTitle({
  title,
  text,
  className,
}: {
  title: string;
  text?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-10 max-w-2xl space-y-3", className)}>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="text-lg text-muted-foreground">{text}</p>}
    </div>
  );
}

export function PageHero({ title, text, badge }: { title: string; text?: string; badge?: string }) {
  return (
    <div className="border-b bg-background">
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-14 sm:px-6 sm:py-16">
        {badge && (
          <span className="inline-block rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand-dark">
            {badge}
          </span>
        )}
        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        {text && <p className="max-w-2xl text-lg text-muted-foreground">{text}</p>}
      </div>
    </div>
  );
}

/** Purple «ИИ» label: everything the AI does is marked (design-system rule). */
export function AiBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-md bg-ai-soft px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-ai">
      {label}
    </span>
  );
}
