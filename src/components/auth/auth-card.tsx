import { InfoIcon } from "lucide-react";

export function AuthCard({
  title,
  subtitle,
  heading,
  demoNotice,
  children,
}: {
  title?: string;
  subtitle?: string;
  /** Instead of title + subtitle, when they depend on the browser (e.g. "code from SMS" vs "from email"). */
  heading?: React.ReactNode;
  /** Only for screens that are still a demo. */
  demoNotice?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-12 sm:py-16">
      <div className="rounded-3xl border bg-background p-6 shadow-sm sm:p-8">
        {heading ?? (
          <>
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            {subtitle && <p className="mt-1.5 text-muted-foreground">{subtitle}</p>}
          </>
        )}
        <div className="mt-6">{children}</div>
      </div>
      {demoNotice && (
        <p className="mt-4 flex items-start gap-2 px-2 text-xs text-muted-foreground">
          <InfoIcon className="mt-px size-3.5 shrink-0" />
          {demoNotice}
        </p>
      )}
    </div>
  );
}
