"use client";

import { useEffect, useState } from "react";
import { BookOpenIcon, CheckIcon, GraduationCapIcon, PresentationIcon, ShieldIcon, XIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { api } from "@/lib/api/client";
import { cn } from "@/lib/utils";
import { AT, ConfirmAction } from "./admin-more";

export const ROLES = ["student", "tutor", "methodist", "admin"] as const;
export type RoleKey = (typeof ROLES)[number];
type TutorStatus = "applicant" | "approved" | "suspended" | "disabled";

export const ROLE_T = {
  ru: {
    names: { student: "Ученик", tutor: "Преподаватель", methodist: "Методист", admin: "Админ" } as Record<string, string>,
    status: { active: "Активен", blocked: "Заблокирован", deleting: "Удаляется", deleted: "Удалён" } as Record<string, string>,
    about: {
      student: "Проходит уроки, записывается к преподавателям, повторяет слова.",
      tutor: "Кабинет преподавателя: расписание, ученики, планы уроков, видеозвонки.",
      methodist: "Отдельных страниц для методиста на сайте пока нет, роль ничего не открывает.",
      admin: "Полный доступ к этой панели: люди, оплаты, удаление, раздача ролей.",
    },
    title: "Роли и доступ",
    hint: "Включите нужное. У одного человека может быть несколько ролей. Каждое изменение попадает в журнал.",
    you: "Это вы: свою роль админа снять нельзя.",
    give: "Дать роль «{r}»?",
    take: "Снять роль «{r}»?",
    giveAdmin: "Этот человек увидит данные всех людей и оплаты, сможет выдавать роли и удалять аккаунты. Давайте роль только тем, кому полностью доверяете. Чтобы открыть панель, ему нужно выйти и войти снова.",
    takeText: { student: "Аккаунт и данные сохранятся. Роль можно вернуть в любой момент.", tutor: "Преподаватель пропадёт из списка у учеников, и новые записи станут невозможны. Уже назначенные уроки сами не отменятся.", methodist: "Аккаунт сохранится. Роль можно вернуть в любой момент.", admin: "Человек сразу потеряет доступ к этой панели." },
    seen: "Ученики видят этого преподавателя",
    unseen: "Ученики пока не видят этого преподавателя",
    needActive: "Аккаунт активен",
    needOk: "Преподаватель одобрен",
    needSub: "Подписка действует",
    until: "до {d}",
    approve: "Одобрить",
    month: "Дать месяц бесплатно",
    monthText: "Подписка преподавателя продлится на 1 месяц, сумма 0 ₸. Запись появится в оплатах.",
    more: "Изменить статус",
    suspend: "Приостановить",
    disable: "Отключить",
    toApplicant: "Вернуть в заявки",
  },
  kk: {
    names: { student: "Оқушы", tutor: "Оқытушы", methodist: "Әдіскер", admin: "Әкімші" } as Record<string, string>,
    status: { active: "Белсенді", blocked: "Бұғатталған", deleting: "Жойылуда", deleted: "Жойылған" } as Record<string, string>,
    about: {
      student: "Сабақтардан өтеді, оқытушыларға жазылады, сөздерді қайталайды.",
      tutor: "Оқытушы кабинеті: кесте, оқушылар, сабақ жоспарлары, бейнеқоңыраулар.",
      methodist: "Сайтта әдіскерге арналған бөлек беттер әзірге жоқ, рөл ештеңе ашпайды.",
      admin: "Осы панельге толық қолжетімділік: адамдар, төлемдер, жою, рөл беру.",
    },
    title: "Рөлдер мен қолжетімділік",
    hint: "Керегін қосыңыз. Бір адамда бірнеше рөл бола алады. Әр өзгеріс журналға жазылады.",
    you: "Бұл сіз: өз әкімші рөліңізді алып тастауға болмайды.",
    give: "«{r}» рөлін беру керек пе?",
    take: "«{r}» рөлін алу керек пе?",
    giveAdmin: "Бұл адам барлық адамдардың деректері мен төлемдерін көреді, рөл беріп, аккаунттарды жоя алады. Рөлді тек толық сенетін адамға беріңіз. Панельді ашу үшін ол шығып, қайта кіруі керек.",
    takeText: { student: "Аккаунт пен деректер сақталады. Рөлді кез келген уақытта қайтаруға болады.", tutor: "Оқытушы оқушылар тізімінен жоғалады, жаңадан жазылу мүмкін болмайды. Белгіленген сабақтар өздігінен тоқтатылмайды.", methodist: "Аккаунт сақталады. Рөлді кез келген уақытта қайтаруға болады.", admin: "Адам бұл панельге қолжетімділіктен бірден айырылады." },
    seen: "Оқушылар бұл оқытушыны көреді",
    unseen: "Оқушылар бұл оқытушыны әзірге көрмейді",
    needActive: "Аккаунт белсенді",
    needOk: "Оқытушы мақұлданған",
    needSub: "Жазылым жарамды",
    until: "{d} дейін",
    approve: "Мақұлдау",
    month: "Бір ай тегін беру",
    monthText: "Оқытушының жазылымы 1 айға ұзарады, сомасы 0 ₸. Жазба төлемдерде көрінеді.",
    more: "Күйін өзгерту",
    suspend: "Тоқтата тұру",
    disable: "Өшіру",
    toApplicant: "Өтінімге қайтару",
  },
};

const ICONS = { student: GraduationCapIcon, tutor: PresentationIcon, methodist: BookOpenIcon, admin: ShieldIcon };
const CHIP: Record<string, string> = { student: "bg-brand-soft text-brand", tutor: "bg-mint-soft text-success", methodist: "bg-sun-soft", admin: "bg-foreground text-background" };

export function RoleChips({ roles, lang }: { roles: string[]; lang: Locale }) {
  if (!roles.length) return <span className="text-muted-foreground">—</span>;
  // Always in the same order, whatever order the server sends.
  const sorted = [...ROLES.filter((r) => roles.includes(r)), ...roles.filter((r) => !(ROLES as readonly string[]).includes(r))];
  return (
    <span className="flex flex-wrap gap-1">
      {sorted.map((r) => (
        <span key={r} className={cn("rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap", CHIP[r] ?? "bg-muted")}>
          {ROLE_T[lang].names[r] ?? r}
        </span>
      ))}
    </span>
  );
}

type Run = (path: string, body: unknown, after?: (r: unknown) => void, rethrow?: boolean) => Promise<void>;

/** Admin → a person: every role with what it opens, an on/off switch, and for a teacher what is missing before students see them. */
export function RolesCard({ id, roles, active, tutor, paidUntil, busy, lang, run }: {
  id: string;
  roles: string[];
  active: boolean;
  tutor: { status: TutorStatus; subscriptionActive: boolean } | null;
  paidUntil: string;
  busy: boolean;
  lang: Locale;
  run: Run;
}) {
  const t = ROLE_T[lang];
  const at = AT[lang];
  const [me, setMe] = useState<string | null>(null);
  useEffect(() => {
    api<{ id: string }>("/me").then((m) => setMe(m.id), () => undefined);
  }, []);

  const set = (role: RoleKey, granted: boolean, rethrow = false) => run(`/admin/users/${id}/roles`, { role, granted }, undefined, rethrow);
  const status = (s: TutorStatus) => run(`/admin/tutors/${id}/status`, { status: s });

  return (
    <section className="min-w-0 rounded-3xl bg-background p-5 shadow-soft">
      <h3 className="font-semibold">{t.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{t.hint}</p>
      <ul className="mt-3 divide-y">
        {ROLES.map((r) => {
          const on = roles.includes(r);
          const name = t.names[r]!;
          const mine = r === "admin" && on && me === id;
          const Icon = ICONS[r];
          return (
            <li key={r} className="py-3 last:pb-0">
              <div className="flex items-start gap-3">
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", on ? CHIP[r] : "bg-muted text-muted-foreground")}>
                  <Icon className="size-4.5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{name}</p>
                  <p className="text-sm text-muted-foreground">{mine ? t.you : t.about[r]}</p>
                </div>
                <ConfirmAction
                  t={at}
                  lang={lang}
                  title={(on ? t.take : t.give).replace("{r}", name)}
                  text={on ? t.takeText[r] : t.giveAdmin}
                  onConfirm={() => set(r, !on, true)}
                  trigger={(ask) => (
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      aria-label={name}
                      disabled={busy || mine}
                      // Taking a role away and making an admin are asked again; the rest is one tap.
                      onClick={() => (on || r === "admin" ? ask() : void set(r, true))}
                      className={cn("relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-50", on ? "bg-brand" : "bg-muted-foreground/40")}
                    >
                      <span className={cn("absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform", on && "translate-x-5")} />
                    </button>
                  )}
                />
              </div>
              {r === "tutor" && on && tutor && (
                <TutorReady t={t} at={at} lang={lang} id={id} active={active} tutor={tutor} paidUntil={paidUntil} busy={busy} run={run} status={status} />
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function TutorReady({ t, at, lang, id, active, tutor, paidUntil, busy, run, status }: {
  t: (typeof ROLE_T)["ru"];
  at: (typeof AT)["ru"];
  lang: Locale;
  id: string;
  active: boolean;
  tutor: { status: TutorStatus; subscriptionActive: boolean };
  paidUntil: string;
  busy: boolean;
  run: Run;
  status: (s: TutorStatus) => Promise<void>;
}) {
  const approved = tutor.status === "approved";
  const seen = active && approved && tutor.subscriptionActive;
  const small = cn(buttonVariants({ variant: "outline" }), "h-8 text-xs");
  const row = (ok: boolean, text: string, action?: React.ReactNode) => (
    <li className="flex min-h-8 flex-wrap items-center gap-2">
      <span className={cn("grid size-5 shrink-0 place-items-center rounded-full", ok ? "bg-success text-white" : "bg-muted-foreground/20 text-muted-foreground")}>
        {ok ? <CheckIcon className="size-3" /> : <XIcon className="size-3" />}
      </span>
      <span className="flex-1">{text}</span>
      {!ok && action}
    </li>
  );
  const others = ([["suspended", t.suspend], ["disabled", t.disable], ["applicant", t.toApplicant]] as const).filter(([s]) => s !== tutor.status);
  return (
    <div className={cn("mt-3 rounded-2xl p-3 text-sm sm:ml-12", seen ? "bg-mint-soft" : "bg-sun-soft")}>
      <p className="font-medium">{seen ? t.seen : t.unseen}</p>
      <ul className="mt-2 space-y-1">
        {row(active, t.needActive)}
        {row(
          approved,
          t.needOk,
          <button type="button" disabled={busy} className={cn(buttonVariants(), "h-8 text-xs")} onClick={() => status("approved")}>
            {t.approve}
          </button>,
        )}
        {row(
          tutor.subscriptionActive,
          tutor.subscriptionActive ? `${t.needSub} ${t.until.replace("{d}", paidUntil)}` : t.needSub,
          <ConfirmAction
            t={at}
            lang={lang}
            danger={false}
            title={t.month}
            text={t.monthText}
            onConfirm={() => run(`/admin/tutors/${id}/subscription`, { months: 1, amountKzt: 0, method: "trial" }, undefined, true)}
            trigger={(ask) => (
              <button type="button" disabled={busy} className={small} onClick={ask}>
                {t.month}
              </button>
            )}
          />,
        )}
      </ul>
      <details className="mt-2">
        <summary className="cursor-pointer text-xs text-muted-foreground">{t.more}</summary>
        <div className="mt-2 flex flex-wrap gap-2">
          {others.map(([s, label]) => (
            <button key={s} type="button" disabled={busy} className={small} onClick={() => status(s)}>
              {label}
            </button>
          ))}
        </div>
      </details>
    </div>
  );
}
