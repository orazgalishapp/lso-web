import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Review } from "@/components/learning/review";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).review.title };
}

export default async function ReviewPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return <Review lang={lang} t={dict.review} />;
}
