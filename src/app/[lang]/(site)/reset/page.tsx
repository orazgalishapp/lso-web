import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { AuthCard } from "@/components/auth/auth-card";
import { ResetForm } from "@/components/auth/reset-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).auth.resetTitle };
}

export default async function ResetPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return (
    <AuthCard title={dict.auth.resetTitle} subtitle={dict.auth.resetSubtitle} demoNotice={dict.common.demoNotice}>
      <ResetForm lang={lang} dict={dict} />
    </AuthCard>
  );
}
