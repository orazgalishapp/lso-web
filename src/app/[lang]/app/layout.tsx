import { Suspense } from "react";
import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { SessionGate } from "@/components/app/session";
import { AiConsentProvider } from "@/components/app/ai-consent";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/** Everything here needs a signed-in account (the API checks every request too). */
export default async function SignedInLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLocale();
  const dict = await getDictionary();
  return (
    <Suspense fallback={null}>
      <SessionGate lang={lang} text={dict.session}>
        <AiConsentProvider lang={lang} text={dict.aiConsent}>
          {children}
        </AiConsentProvider>
      </SessionGate>
    </Suspense>
  );
}
