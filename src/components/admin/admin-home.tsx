"use client";

import { useState } from "react";
import { ChevronRightIcon, CircleCheckIcon, SearchIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

type Person = { id: string; displayName: string };
export type Overview = {
  users: number;
  students: number;
  tutors: number;
  tutorApplicants: number;
  tutorsWithPaidSubscription: number;
  upcomingLessons: number;
  lessonsCompleted30d: number;
  lessonsMarkedPaid30d: number;
  subscriptionRevenue30dKzt: number;
  subscriptionPriceKzt: number;
  openComplaints: number;
  planPaymentsToCheck: number;
  tutorStrikeAlerts: { tutor: Person; strikes: number; windowDays: number }[];
  subscriptionsEndingSoon: { tutor: Person; paidUntil: string }[];
};
type Go = "users" | "tutors" | "lessons" | "payments" | "complaints";

const T = {
  ru: {
    find: "Найти человека", ph: "Имя, email или телефон", search: "Найти",
    todo: "Нужно ваше внимание", calm: "Всё сделано: новых оплат, заявок и жалоб нет.",
    pay: "Проверить оплаты учеников", payS: "Ученики нажали «Я оплатил» и ждут, пока откроются уроки",
    apply: "Рассмотреть заявки преподавателей", applyS: "Пока вы не одобрите, ученики их не видят",
    comp: "Ответить на жалобы", compS: "Новые и те, что уже на проверке",
    strikes: "Преподаватель пропускает уроки", strikesS: "{n} пропусков или поздних отмен за {d} дней",
    ending: "Заканчивается подписка преподавателя", endingS: "Действует до {d}. Потом ученики перестанут видеть этого преподавателя",
    numbers: "Коротко о школе", days: "за 30 дней",
    n: { students: "Учеников", tutors: "Преподавателей", paidT: "Преподавателей с подпиской", up: "Будущих уроков", done: "Проведено уроков", marked: "Уроков с отметкой «оплатил»", money: "Поступления на счёт UiLearn" },
  },
  kk: {
    find: "Адамды табу", ph: "Аты, email немесе телефон", search: "Іздеу",
    todo: "Назарыңызды қажет етеді", calm: "Бәрі орындалған: жаңа төлем, өтінім және шағым жоқ.",
    pay: "Оқушылардың төлемін тексеру", payS: "Оқушылар «Мен төледім» батырмасын басып, сабақтың ашылуын күтуде",
    apply: "Оқытушы өтінімдерін қарау", applyS: "Сіз мақұлдағанша оқушылар оларды көрмейді",
    comp: "Шағымдарға жауап беру", compS: "Жаңа және тексерудегі шағымдар",
    strikes: "Оқытушы сабақ өткізіп алуда", strikesS: "{d} күнде {n} рет өткізіп алды немесе кеш тоқтатты",
    ending: "Оқытушының жазылымы аяқталуда", endingS: "{d} дейін жарамды. Одан кейін оқушылар бұл оқытушыны көрмейді",
    numbers: "Мектеп туралы қысқаша", days: "30 күнде",
    n: { students: "Оқушылар", tutors: "Оқытушылар", paidT: "Жазылымы бар оқытушылар", up: "Алдағы сабақтар", done: "Өткізілген сабақтар", marked: "«Төледім» белгісі бар сабақтар", money: "UiLearn шотына түскен ақша" },
  },
};

/** The first screen of the admin area: what waits for the owner, a quick search, the main numbers. */
export function AdminHome({ data, lang, go, onOpen, onSearch }: { data: Overview | null; lang: Locale; go: (tab: Go) => void; onOpen: (id: string) => void; onSearch: (q: string) => void }) {
  const t = T[lang];
  const [q, setQ] = useState("");
  const day = (iso: string) => new Date(iso).toLocaleDateString(lang === "kk" ? "kk-KZ" : "ru-RU", { day: "numeric", month: "long", timeZone: "Asia/Almaty" });
  if (!data) return null;
  const tasks = [
    ...(data.planPaymentsToCheck ? [{ key: "pay", title: t.pay, sub: t.payS, n: data.planPaymentsToCheck, act: () => go("payments") }] : []),
    ...(data.openComplaints ? [{ key: "comp", title: t.comp, sub: t.compS, n: data.openComplaints, act: () => go("complaints") }] : []),
    ...(data.tutorApplicants ? [{ key: "apply", title: t.apply, sub: t.applyS, n: data.tutorApplicants, act: () => go("tutors") }] : []),
    ...data.tutorStrikeAlerts.map((a) => ({ key: `s${a.tutor.id}`, title: `${t.strikes}: ${a.tutor.displayName}`, sub: t.strikesS.replace("{n}", String(a.strikes)).replace("{d}", String(a.windowDays)), n: 0, act: () => onOpen(a.tutor.id) })),
    ...data.subscriptionsEndingSoon.map((a) => ({ key: `e${a.tutor.id}`, title: `${t.ending}: ${a.tutor.displayName}`, sub: t.endingS.replace("{d}", day(a.paidUntil)), n: 0, act: () => onOpen(a.tutor.id) })),
  ];
  const numbers: [string, string, Go, string?][] = [
    [t.n.students, data.students.toLocaleString("ru-RU"), "users"],
    [t.n.tutors, data.tutors.toLocaleString("ru-RU"), "tutors"],
    [t.n.paidT, data.tutorsWithPaidSubscription.toLocaleString("ru-RU"), "tutors"],
    [t.n.up, data.upcomingLessons.toLocaleString("ru-RU"), "lessons"],
    [t.n.done, data.lessonsCompleted30d.toLocaleString("ru-RU"), "lessons", t.days],
    [t.n.marked, data.lessonsMarkedPaid30d.toLocaleString("ru-RU"), "lessons", t.days],
    [t.n.money, `${data.subscriptionRevenue30dKzt.toLocaleString("ru-RU")} ₸`, "payments", t.days],
  ];
  return (
    <div className="grid gap-4">
      <form
        className="flex gap-2 rounded-3xl bg-background p-3 shadow-soft"
        onSubmit={(e) => {
          e.preventDefault();
          onSearch(q.trim());
        }}
      >
        <label className="flex min-w-0 flex-1 items-center gap-2 px-2">
          <SearchIcon className="size-5 shrink-0 text-muted-foreground" />
          <span className="sr-only">{t.find}</span>
          <input className="h-10 w-full min-w-0 bg-transparent text-sm outline-none" placeholder={`${t.find}: ${t.ph.toLowerCase()}`} value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        <button className={cn(buttonVariants(), "h-10")}>{t.search}</button>
      </form>

      <section className="rounded-3xl bg-background p-5 shadow-soft">
        <h2 className="font-semibold">{t.todo}</h2>
        {tasks.length === 0 ? (
          <p className="mt-3 flex items-center gap-2 rounded-2xl bg-mint-soft p-3 text-sm text-success">
            <CircleCheckIcon className="size-5 shrink-0" /> {t.calm}
          </p>
        ) : (
          <ul className="mt-2 divide-y">
            {tasks.map((x) => (
              <li key={x.key}>
                <button type="button" onClick={x.act} className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left hover:bg-muted">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sun-soft text-sm font-semibold tabular-nums">{x.n || "!"}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{x.title}</span>
                    <span className="block text-sm text-muted-foreground">{x.sub}</span>
                  </span>
                  <ChevronRightIcon className="size-5 shrink-0 text-muted-foreground" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="mb-3 px-1 font-semibold">{t.numbers}</h2>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {numbers.map(([label, value, tab, note]) => (
            <button key={label} type="button" onClick={() => go(tab)} className="flex flex-col rounded-3xl bg-background p-4 text-left shadow-soft hover:ring-2 hover:ring-brand/40">
              <span className="text-sm text-muted-foreground">
                {label}
                {note && `, ${note}`}
              </span>
              <span className="mt-auto pt-1 text-2xl font-semibold tabular-nums">{value}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
