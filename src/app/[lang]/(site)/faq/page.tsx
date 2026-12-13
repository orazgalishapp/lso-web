import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import { getDictionary } from "@/i18n/dictionaries";
import { PageHero, Section } from "@/components/site/section";
import { FaqSearch } from "@/components/site/faq-search";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return pageMeta("/faq", d.faq.title);
}

export default async function FaqPage() {
  const dict = await getDictionary();
  return (
    <>
      <PageHero title={dict.faq.title} />
      <Section className="pt-10">
        <FaqSearch dict={dict} />
      </Section>
    </>
  );
}
