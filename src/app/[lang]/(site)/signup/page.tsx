import { Suspense } from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { AuthCard } from "@/components/auth/auth-card";
import { SignupForm } from "@/components/auth/signup-form";

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta("/signup", (await getDictionary()).auth.signupTitle);
}

export default async function SignupPage({ searchParams }: PageProps<"/[lang]/signup">) {
  const lang = await getLocale();
  const dict = await getDictionary();

  return (
    <Suspense
      fallback={
        <AuthCard title={dict.auth.signupTitle} subtitle={dict.auth.signupSubtitle}>
          <div className="h-[34rem] animate-pulse rounded-3xl bg-muted" />
        </AuthCard>
      }
    >
      <SignupContent lang={lang} dict={dict} searchParams={searchParams} />
    </Suspense>
  );
}

/** Reads ?plan=, ?next=test and ?role=tutor (request-time data, so it streams in). */
async function SignupContent({
  lang,
  dict,
  searchParams,
}: {
  lang: Locale;
  dict: Dictionary;
  searchParams: PageProps<"/[lang]/signup">["searchParams"];
}) {
  const { plan, next, role } = await searchParams;
  return (
    <AuthCard
      title={role === "tutor" ? dict.auth.tutorSignup : dict.auth.signupTitle}
      subtitle={role === "tutor" ? dict.auth.tutorSignupSubtitle : dict.auth.signupSubtitle}
    >
      <SignupForm lang={lang} dict={dict} plan={typeof plan === "string" ? plan : undefined} afterTest={next === "test"} asTutor={role === "tutor"} />
    </AuthCard>
  );
}
