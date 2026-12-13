"use client";

import { useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { Loader2Icon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const CODE = /^[A-Za-z0-9_-]{4,32}$/;

/**
 * A tutor's personal link `/{lang}/tutors/{id}?invite=CODE` → that tutor's booking page.
 * The code travels only in the address (never saved in the browser) and goes into POST /v1/bookings.
 */
export function InviteRedirect({ lang }: { lang: Locale }) {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const invite = useSearchParams().get("invite") ?? "";
  useEffect(() => {
    if (!UUID.test(id)) {
      router.replace(href(lang, "/tutors"));
      return;
    }
    const q = new URLSearchParams({ id });
    if (CODE.test(invite)) q.set("invite", invite);
    router.replace(`${href(lang, "/app/tutors/book")}?${q}`);
  }, [id, invite, lang, router]);
  return (
    <div role="status" className="grid place-items-center py-24 text-muted-foreground">
      <Loader2Icon className="size-6 animate-spin" />
    </div>
  );
}
