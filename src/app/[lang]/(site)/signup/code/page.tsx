import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { AuthCard } from "@/components/auth/auth-card";
import { CodeForm, CodeHeading } from "@/components/auth/code-form";

export async function generateMetadata(): Promise<Metadata> {
  // The code may come by SMS or by email: a neutral tab title.
  return pageMeta("/signup/code", (await getLocale()) === "kk" ? "Растау коды" : "Код подтверждения", undefined, { index: false });
}

export default async function CodePage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return (
    <AuthCard heading={<CodeHeading lang={lang} dict={dict} />}>
      <CodeForm lang={lang} dict={dict} />
    </AuthCard>
  );
}
