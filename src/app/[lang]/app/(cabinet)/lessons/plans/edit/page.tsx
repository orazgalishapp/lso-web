import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "@/i18n/dictionaries";
import { PlanEditorRoute } from "@/components/plans/plan-editor";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Сабақ жоспары" : "План урока" };
}

/**
 * Tutor: the lesson plan builder. `?id=<uuid>` → that plan; no id → a new one (`?from=sample` → the school example).
 * The id is in the query, not the path, so the cabinet menu around it can be prerendered.
 */
export default async function PlanPage() {
  const lang = await getLocale();
  return (
    <Suspense fallback={null}>
      <PlanEditorRoute lang={lang} />
    </Suspense>
  );
}
