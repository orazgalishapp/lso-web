import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { AuthCard } from "@/components/auth/auth-card";
import { CodeForm } from "@/components/auth/code-form";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).auth.codeTitle };
}

export default async function CodePage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return (
    <AuthCard title={dict.auth.codeTitle} subtitle={dict.auth.codeSubtitle} demoNotice={dict.common.demoNotice}>
      <CodeForm lang={lang} dict={dict} />
    </AuthCard>
  );
}
