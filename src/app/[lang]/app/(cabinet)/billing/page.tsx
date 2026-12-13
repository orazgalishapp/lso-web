import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Billing } from "@/components/billing/billing";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).billing.title };
}

export default async function BillingPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return <Billing lang={lang} t={dict.billing} />;
}
