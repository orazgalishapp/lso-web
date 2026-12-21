import type { Locale } from "@/i18n/config";
import type { Schemas } from "@/lib/api/client";
import { cn } from "@/lib/utils";

export type ExplainLanguage = Schemas["ExplainLanguage"];

/** The order of the picker; the tutor's own order is kept when saving. */
export const EXPLAIN_LANGS: ExplainLanguage[] = ["kk", "ru", "en", "uz", "ky", "tr", "zh"];

export const EXPLAIN_LANG_NAMES: Record<Locale, Record<ExplainLanguage, string>> = {
  ru: { kk: "Казахский", ru: "Русский", en: "Только английский", uz: "Узбекский", ky: "Кыргызский", tr: "Турецкий", zh: "Китайский" },
  kk: { kk: "Қазақ тілі", ru: "Орыс тілі", en: "Тек ағылшын тілі", uz: "Өзбек тілі", ky: "Қырғыз тілі", tr: "Түрік тілі", zh: "Қытай тілі" },
};

/** "Объясняет на: Казахский · Русский" chips for a tutor card. Nothing when the tutor has not said. */
export function ExplainLangChips({ langs, lang, className }: { langs: ExplainLanguage[] | undefined; lang: Locale; className?: string }) {
  if (!langs?.length) return null;
  return (
    <p className={cn("flex flex-wrap items-center gap-1.5 text-xs", className)}>
      <span className="text-muted-foreground">{lang === "kk" ? "Түсіндіреді:" : "Объясняет на:"}</span>
      {langs.map((l) => (
        <span key={l} className="rounded-full bg-brand-soft px-2 py-0.5 font-medium text-brand-dark">
          {EXPLAIN_LANG_NAMES[lang][l]}
        </span>
      ))}
    </p>
  );
}
