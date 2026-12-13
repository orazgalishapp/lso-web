import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { PageHero, Section, SectionTitle } from "@/components/site/section";
import { TutorGrid } from "@/components/site/tutor-grid";
import Link from "next/link";
import { href } from "@/i18n/config";
import { buttonVariants } from "@/components/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return pageMeta("/tutors", d.tutors.title, d.tutors.subtitle);
}

export default async function TutorsPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const t = dict.tutors;

  return (
    <>
      <PageHero title={t.title} text={t.subtitle} />
      {/* The only entry point for teachers (decided 2026-12-11): «Преподаватели» → «Стать преподавателем». */}
      <Section className="pt-6 pb-0">
        <div className="flex flex-col gap-4 rounded-3xl bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-brand-dark">{lang === "kk" ? "Сіз ағылшын тілі мұғалімісіз бе?" : "Вы преподаёте английский?"}</h2>
            <p className="mt-1 text-sm text-foreground/70">
              {lang === "kk"
                ? "Сабақтарды UiLearn-де өткізіңіз: бейнесабақ бөлмесі, ЖИ сабақ жоспарлары, кесте. Оқушылар сізге Kaspi арқылы тікелей төлейді."
                : "Ведите уроки на UiLearn: видеокомната, планы уроков с ИИ, расписание. Ученики платят вам напрямую через Kaspi."}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Link href={`${href(lang, "/signup")}?role=tutor`} className={buttonVariants({ size: "lg" })}>
              {dict.nav.teach}
            </Link>
            <Link href={href(lang, "/teach")} className={buttonVariants({ variant: "outline", size: "lg" })}>
              {lang === "kk" ? "Толығырақ" : "Подробнее"}
            </Link>
          </div>
        </div>
      </Section>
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
