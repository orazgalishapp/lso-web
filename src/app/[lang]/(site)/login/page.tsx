import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta("/login", (await getDictionary()).auth.loginTitle);
}

export default async function LoginPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return (
    <AuthCard title={dict.auth.loginTitle} subtitle={dict.auth.loginSubtitle}>
      <LoginForm lang={lang} dict={dict} />
    </AuthCard>
  );
}
