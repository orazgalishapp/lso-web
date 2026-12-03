import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { PageHero, Section, SectionTitle } from "@/components/site/section";
import { TutorGrid } from "@/components/site/tutor-grid";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).tutors.title };
}

export default async function TutorsPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const t = dict.tutors;

  return (
    <>
      <PageHero title={t.title} text={t.subtitle} />
      <Section className="pt-10">
        <TutorGrid lang={lang} dict={dict} />
      </Section>
      <Section className="border-t bg-background">
        <SectionTitle title={t.selectionTitle} />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.selection.map((s, i) => (
            <li key={s.title} className="rounded-3xl bg-page p-6">
              <span className="mb-4 grid size-10 place-items-center rounded-full bg-brand font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
