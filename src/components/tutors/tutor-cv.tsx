"use client";

import { AwardIcon, BriefcaseIcon, GraduationCapIcon, MessageCircleIcon, SparklesIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Schemas } from "@/lib/api/client";
import { Avatar } from "@/components/live/my-lessons";
import { cn } from "@/lib/utils";
import { ExplainLangChips, type ExplainLanguage } from "./explain-langs";

export type Specialty = Schemas["TutorSpecialty"];
export type EnglishLevel = "b2" | "c1" | "c2" | "native";
export type Certificate = Schemas["TutorCertificate"];
export type Education = Schemas["TutorEducation"];
export type WorkPlace = Schemas["TutorWorkPlace"];

/** The CV fields a student sees (the same on the catalogue card, the booking page and the tutor's own preview). */
export interface Cv {
  displayName: string;
  bio: string;
  explainLanguages: ExplainLanguage[];
  headline: string;
  experienceYears: number | null;
  englishLevel: EnglishLevel | null;
  specialties: Specialty[];
  certificates: Certificate[];
  education: Education[];
  workHistory: WorkPlace[];
  lessonStyle: string;
  photoUrl: string | null;
}

/** The picker order: what students look for most first. */
export const SPECIALTIES: Specialty[] = ["general", "speaking", "grammar", "beginners", "ielts", "toefl", "cambridge", "ent", "business", "it", "kids", "teens", "interview", "travel"];

export const SPECIALTY_NAMES: Record<Locale, Record<Specialty, string>> = {
  ru: {
    general: "Общий английский",
    speaking: "Разговорный",
    grammar: "Грамматика",
    beginners: "С нуля",
    ielts: "IELTS",
    toefl: "TOEFL",
    cambridge: "Cambridge (FCE, CAE)",
    ent: "ЕНТ / НИШ",
    business: "Бизнес-английский",
    it: "Английский для IT",
    kids: "Дети",
    teens: "Подростки",
    interview: "Собеседования",
    travel: "Для путешествий",
  },
  kk: {
    general: "Жалпы ағылшын",
    speaking: "Ауызекі сөйлеу",
    grammar: "Грамматика",
    beginners: "Нөлден",
    ielts: "IELTS",
    toefl: "TOEFL",
    cambridge: "Cambridge (FCE, CAE)",
    ent: "ҰБТ / НЗМ",
    business: "Іскерлік ағылшын",
    it: "IT үшін ағылшын",
    kids: "Балалар",
    teens: "Жасөспірімдер",
    interview: "Сұхбатқа дайындық",
    travel: "Саяхатқа",
  },
};

export const ENGLISH_LEVELS: EnglishLevel[] = ["b2", "c1", "c2", "native"];
export const ENGLISH_NAMES: Record<Locale, Record<EnglishLevel, string>> = {
  ru: { b2: "B2", c1: "C1", c2: "C2", native: "Носитель языка" },
  kk: { b2: "B2", c1: "C1", c2: "C2", native: "Ана тілі" },
};

const T = {
  ru: {
    years: (n: number) => `${n} ${plural(n, "год", "года", "лет")} преподаёт`,
    english: "Английский",
    certs: "Сертификаты",
    education: "Образование",
    work: "Где преподавал(а)",
    style: "Как проходят уроки",
    about: "О себе",
    empty: "Преподаватель ещё не заполнил профиль.",
  },
  kk: {
    years: (n: number) => `${n} жыл сабақ береді`,
    english: "Ағылшын",
    certs: "Сертификаттар",
    education: "Білімі",
    work: "Қайда сабақ берді",
    style: "Сабақ қалай өтеді",
    about: "Өзі туралы",
    empty: "Оқытушы профилін әлі толтырмаған.",
  },
};

function plural(n: number, one: string, few: string, many: string) {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return one;
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few;
  return many;
}

/** The tutor's photo (same-site API path), or the coloured letter when there is none. */
export function TutorPhoto({ name, photoUrl, className }: { name: string; photoUrl: string | null | undefined; className?: string }) {
  if (!photoUrl) return <Avatar name={name || "?"} className={className} />;
  // eslint-disable-next-line @next/next/no-img-element -- served by our API with the session cookie
  return <img src={`/api${photoUrl}`} alt="" className={cn("shrink-0 rounded-full object-cover", className)} />;
}

/** «12 лет преподаёт · Английский C2» — the short facts line under the name. */
export function CvFacts({ cv, lang, className }: { cv: Pick<Cv, "experienceYears" | "englishLevel">; lang: Locale; className?: string }) {
  const t = T[lang];
  const parts = [
    cv.experienceYears != null && cv.experienceYears > 0 ? t.years(cv.experienceYears) : null,
    cv.englishLevel ? `${t.english} ${ENGLISH_NAMES[lang][cv.englishLevel]}` : null,
  ].filter(Boolean);
  if (!parts.length) return null;
  return <p className={cn("text-sm text-muted-foreground", className)}>{parts.join(" · ")}</p>;
}

export function SpecialtyChips({ items, lang, className, max }: { items: Specialty[]; lang: Locale; className?: string; max?: number }) {
  if (!items.length) return null;
  const shown = max ? items.slice(0, max) : items;
  return (
    <p className={cn("flex flex-wrap gap-1.5", className)}>
      {shown.map((s) => (
        <span key={s} className="rounded-full bg-mint-soft px-2.5 py-0.5 text-xs font-medium text-success">
          {SPECIALTY_NAMES[lang][s]}
        </span>
      ))}
      {max && items.length > max && <span className="px-1 text-xs text-muted-foreground">+{items.length - max}</span>}
    </p>
  );
}

export function CertificateBadges({ items, className }: { items: Certificate[]; className?: string }) {
  if (!items.length) return null;
  return (
    <p className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((c, i) => (
        <span key={i} className="inline-flex items-center gap-1 rounded-lg border border-sun/50 bg-sun-soft px-2 py-0.5 text-xs font-semibold">
          <AwardIcon className="size-3.5 shrink-0 text-sun" />
          {c.name}
          {c.detail && <span className="font-normal text-muted-foreground">{c.detail}</span>}
        </span>
      ))}
    </p>
  );
}

/** The whole CV: header (photo, name, headline, facts), then the sections that are filled. */
export function TutorCvView({ cv, lang, className, header = true, hide = [] }: { cv: Cv; lang: Locale; className?: string; header?: boolean; hide?: ("specialties" | "certificates" | "bio")[] }) {
  const t = T[lang];
  const nothing = !cv.headline && !cv.bio && !cv.lessonStyle && !cv.certificates.length && !cv.education.length && !cv.workHistory.length && !cv.specialties.length;
  return (
    <div className={cn("grid gap-5 [overflow-wrap:anywhere]", className)}>
      {header && <div className="flex items-start gap-4">
        <TutorPhoto name={cv.displayName} photoUrl={cv.photoUrl} className="size-20 text-3xl" />
        <div className="min-w-0 flex-1">
          <p className="text-xl font-semibold">{cv.displayName || "—"}</p>
          {cv.headline && <p className="mt-0.5 font-medium text-brand-dark">{cv.headline}</p>}
          <CvFacts cv={cv} lang={lang} className="mt-1" />
          <ExplainLangChips langs={cv.explainLanguages} lang={lang} className="mt-2" />
        </div>
      </div>}
      {nothing && <p className="rounded-2xl bg-page p-4 text-sm text-muted-foreground">{t.empty}</p>}
      {!hide.includes("specialties") && <SpecialtyChips items={cv.specialties} lang={lang} />}
      {!hide.includes("certificates") && cv.certificates.length > 0 && (
        <CvBlock icon={<AwardIcon />} title={t.certs}>
          <CertificateBadges items={cv.certificates} />
        </CvBlock>
      )}
      {!hide.includes("bio") && cv.bio && (
        <CvBlock icon={<SparklesIcon />} title={t.about}>
          <p className="whitespace-pre-line">{cv.bio}</p>
        </CvBlock>
      )}
      {cv.lessonStyle && (
        <CvBlock icon={<MessageCircleIcon />} title={t.style}>
          <p className="whitespace-pre-line">{cv.lessonStyle}</p>
        </CvBlock>
      )}
      {cv.workHistory.length > 0 && (
        <CvBlock icon={<BriefcaseIcon />} title={t.work}>
          <Timeline items={cv.workHistory.map((w) => ({ main: w.place, sub: w.role, when: w.years }))} />
        </CvBlock>
      )}
      {cv.education.length > 0 && (
        <CvBlock icon={<GraduationCapIcon />} title={t.education}>
          <Timeline items={cv.education.map((e) => ({ main: e.place, sub: e.degree, when: e.year }))} />
        </CvBlock>
      )}
    </div>
  );
}

function CvBlock({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <section className="text-sm">
      <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase [&_svg]:size-3.5">
        {icon}
        {title}
      </h3>
      {children}
    </section>
  );
}

function Timeline({ items }: { items: { main: string; sub: string; when: string }[] }) {
  return (
    <ol className="grid gap-2 border-l-2 border-brand-soft pl-4">
      {items.map((x, i) => (
        <li key={i} className="relative">
          <span className="absolute top-1.5 -left-[21px] size-2 rounded-full bg-brand" />
          <p className="font-medium">
            {x.main}
            {x.when && <span className="ml-2 text-xs font-normal text-muted-foreground tabular-nums">{x.when}</span>}
          </p>
          {x.sub && <p className="text-muted-foreground">{x.sub}</p>}
        </li>
      ))}
    </ol>
  );
}

/** How full the CV is (0–100) and what is still missing, for the tutor's own page. */
export function cvProgress(cv: Cv, lang: Locale): { percent: number; missing: string[] } {
  const ru = lang === "ru";
  const checks: [boolean, string][] = [
    [!!cv.photoUrl, ru ? "фото" : "фото"],
    [cv.headline.trim().length >= 5, ru ? "заголовок" : "тақырып"],
    [cv.explainLanguages.length > 0, ru ? "языки объяснения" : "түсіндіру тілдері"],
    [cv.specialties.length > 0, ru ? "специализация" : "мамандану"],
    [cv.experienceYears != null, ru ? "опыт" : "тәжірибе"],
    [cv.englishLevel != null, ru ? "уровень английского" : "ағылшын деңгейі"],
    [cv.certificates.length > 0, ru ? "сертификаты" : "сертификаттар"],
    [cv.bio.trim().length >= 40, ru ? "о себе" : "өзім туралы"],
    [cv.lessonStyle.trim().length >= 30, ru ? "как проходят уроки" : "сабақ қалай өтеді"],
    [cv.education.length > 0 || cv.workHistory.length > 0, ru ? "образование или опыт работы" : "білім немесе жұмыс тәжірибесі"],
  ];
  const done = checks.filter(([ok]) => ok).length;
  return { percent: Math.round((done / checks.length) * 100), missing: checks.filter(([ok]) => !ok).map(([, name]) => name) };
}
