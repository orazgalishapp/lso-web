"use client";

import { useParams } from "next/navigation";
import { TriangleAlertIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

// An error boundary runs in the browser without the dictionaries, so its two lines live here (ru + kk).
const T = {
  ru: { title: "Не получилось открыть страницу", text: "Попробуйте ещё раз. Если не поможет — обновите страницу.", retry: "Попробовать снова" },
  kk: { title: "Бетті ашу мүмкін болмады", text: "Қайталап көріңіз. Көмектеспесе, бетті жаңартыңыз.", retry: "Қайта көру" },
};

export default function CabinetError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const { lang } = useParams<{ lang: string }>();
  const t = T[lang === "kk" ? "kk" : "ru"];
  return (
    <div role="alert" className="mx-auto max-w-md py-16 text-center">
      <TriangleAlertIcon className="mx-auto size-8 text-warning" />
      <h1 className="mt-4 text-xl font-semibold">{t.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
      <button className={`${buttonVariants()} mt-6`} onClick={reset}>
        {t.retry}
      </button>
    </div>
  );
}
