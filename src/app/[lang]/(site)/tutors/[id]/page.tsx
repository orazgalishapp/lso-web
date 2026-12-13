import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "@/i18n/dictionaries";
import { InviteRedirect } from "@/components/tutors/invite-redirect";

export const metadata: Metadata = { robots: { index: false, follow: false } };

/** A tutor's invite link: forwards to booking with that tutor (sign-in first if needed). */
export default async function TutorInvitePage() {
  const lang = await getLocale();
  return (
    <Suspense fallback={null}>
      <InviteRedirect lang={lang} />
    </Suspense>
  );
}
