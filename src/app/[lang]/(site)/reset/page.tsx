import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { AuthCard } from "@/components/auth/auth-card";
import { ResetForm } from "@/components/auth/reset-form";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta("/reset", (await getDictionary()).auth.resetTitle, undefined, { index: false });
}

export default async function ResetPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return (
    <AuthCard title={dict.auth.resetTitle} subtitle={dict.auth.resetSubtitle}>
      <ResetForm lang={lang} dict={dict} />
    </AuthCard>
  );
}
