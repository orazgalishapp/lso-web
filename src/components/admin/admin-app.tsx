"use client";

import { PlatformStatusTab } from "@/components/admin/platform-status";
import { AnalyticsTab } from "@/components/admin/analytics-tab";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";
import { AT, AuditDetails, CancelLessonButton, ComplaintsTab, ConfirmAction, ConsentHistory, DataRequestsTab, DeleteOnRequest, DocumentCheck, RefundButton, ViewAsBlock, type ATx } from "./admin-more";

// ---------------------------------------------------------------- API shapes (lso-api /v1/admin/*)

type Person = { id: string; displayName: string };
type AdminUser = { id: string; displayName: string; email: string | null; phone: string | null; status: string; roles: string[]; uiLang: string; createdAt: string };
type AdminTutor = {
  status: "applicant" | "approved" | "suspended" | "disabled";
  bio: string;
  lessonPriceKzt: number | null;
  kaspiPhone: string | null;
  kaspiPayUrl: string | null;
  subscriptionPaidUntil: string | null;
  subscriptionActive: boolean;
  documentCheck?: { documentType: "id_card" | "passport" | "residence_permit"; last4: string; checkedAt: string | null } | null;
};
type AdminBooking = {
  id: string;
  status: string;
  startsAt: string;
  endsAt: string;
  student: Person;
  tutor: Person;
  studentPaidAt: string | null;
  tutorReceivedAt: string | null;
  cancelledAt: string | null;
  lateCancel: boolean;
};
type AdminPayment = { id: string; amountKzt: number; months: number; method: "manual" | "trial"; periodFrom: string; periodTo: string; note: string | null; createdAt: string };
type Detail = {
  user: AdminUser & { birthDate: string | null; lastLoginAt: string | null; blockedReason: string | null };
  student: { level: string | null; explainLang: string; goals: string[]; onboardingCompletedAt: string | null } | null;
  tutor: AdminTutor | null;
  lessons: AdminBooking[];
  subscriptionPayments: AdminPayment[];
};
type Overview = {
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
};
type Audit = { id: string; action: string; admin: Person | null; target: Person | null; details: Record<string, unknown> | null; createdAt: string };

// ---------------------------------------------------------------- texts

const T = {
  ru: {
    title: "Админ-панель",
    tabs: { status: "Статус платформы", analytics: "Аналитика", overview: "Обзор", users: "Люди", tutors: "Преподаватели", lessons: "Уроки", complaints: "Жалобы", payments: "Подписки", requests: "Запросы данных", log: "Журнал" },
    notFound: "Страница не найдена.",
    signedOut: "Войдите в аккаунт администратора.",
    reauth: "Для админ-панели нужен свежий вход (сессия администратора — 12 часов). Выйдите и войдите снова.",
    relogin: "Выйти и войти снова",
    login: "Войти",
    toSite: "На сайт",
    logout: "Выйти",
    search: "Имя, email или телефон",
    all: "Все роли",
    find: "Найти",
    name: "Имя",
    contact: "Контакт",
    roles: "Роли",
    status: "Статус",
    created: "Создан",
    open: "Открыть",
    close: "Закрыть",
    empty: "Пусто",
    price: "Цена урока",
    kaspi: "Kaspi",
    sub: "Подписка до",
    lessonsDone: "Уроков проведено",
    approve: "Одобрить",
    suspend: "Приостановить",
    disable: "Отключить",
    toApplicant: "Вернуть в заявки",
    addPayment: "Записать оплату подписки",
    months: "Месяцев",
    amount: "Сумма, ₸",
    method: "Как",
    manual: "Оплата",
    trial: "Бесплатно (пробный)",
    note: "Заметка (например, номер платежа Kaspi)",
    record: "Записать",
    block: "Заблокировать",
    unblock: "Разблокировать",
    blockReason: "Причина блокировки",
    grant: "Дать роль",
    revoke: "Снять роль",
    when: "Когда",
    student: "Ученик",
    tutor: "Преподаватель",
    paid: "Ученик: оплатил",
    received: "Преп.: получил",
    upcoming: "Будущие",
    past: "Прошедшие",
    period: "Период",
    action: "Действие",
    who: "Кто",
    target: "Кого",
    details: "Детали",
    birth: "Дата рождения",
    lastLogin: "Последний вход",
    level: "Уровень",
    payments: "Оплаты подписки",
    lessons: "Уроки",
    warning: "Внимание",
    saved: "Готово",
    confirmBlock: "Заблокировать этого человека? Он сразу выйдет из всех сессий.",
    ov: {
      users: "Аккаунтов",
      students: "Учеников",
      tutors: "Преподавателей",
      tutorApplicants: "Заявок преподавателей",
      tutorsWithPaidSubscription: "С оплаченной подпиской",
      upcomingLessons: "Будущих уроков",
      lessonsCompleted30d: "Уроков за 30 дней",
      lessonsMarkedPaid30d: "Отмечено «оплатил» за 30 дней",
      subscriptionRevenue30dKzt: "Подписки за 30 дней, ₸",
    },
    tutorStatus: { applicant: "заявка", approved: "одобрен", suspended: "приостановлен", disabled: "отключён" },
    logNote: "Каждое действие и каждый просмотр карточки человека записываются в журнал.",
  },
  kk: {
    title: "Әкімші панелі",
    tabs: { status: "Платформа күйі", analytics: "Аналитика", overview: "Шолу", users: "Адамдар", tutors: "Оқытушылар", lessons: "Сабақтар", complaints: "Шағымдар", payments: "Жазылымдар", requests: "Деректер сұраулары", log: "Журнал" },
    notFound: "Бет табылмады.",
    signedOut: "Әкімші аккаунтына кіріңіз.",
    reauth: "Әкімші панеліне жаңа кіру керек (әкімші сессиясы — 12 сағат). Шығып, қайта кіріңіз.",
    relogin: "Шығып, қайта кіру",
    login: "Кіру",
    toSite: "Сайтқа",
    logout: "Шығу",
    search: "Аты, email немесе телефон",
    all: "Барлық рөлдер",
    find: "Іздеу",
    name: "Аты",
    contact: "Байланыс",
    roles: "Рөлдер",
    status: "Күйі",
    created: "Құрылған",
    open: "Ашу",
    close: "Жабу",
    empty: "Бос",
    price: "Сабақ бағасы",
    kaspi: "Kaspi",
    sub: "Жазылым мерзімі",
    lessonsDone: "Өткізілген сабақтар",
    approve: "Мақұлдау",
    suspend: "Тоқтата тұру",
    disable: "Өшіру",
    toApplicant: "Өтінімге қайтару",
    addPayment: "Жазылым төлемін жазу",
    months: "Ай саны",
    amount: "Сома, ₸",
    method: "Қалай",
    manual: "Төлем",
    trial: "Тегін (сынақ)",
    note: "Ескертпе (мысалы, Kaspi төлем нөмірі)",
    record: "Жазу",
    block: "Бұғаттау",
    unblock: "Бұғаттан шығару",
    blockReason: "Бұғаттау себебі",
    grant: "Рөл беру",
    revoke: "Рөлді алу",
    when: "Қашан",
    student: "Оқушы",
    tutor: "Оқытушы",
    paid: "Оқушы: төледі",
    received: "Оқытушы: алды",
    upcoming: "Алдағы",
    past: "Өткен",
    period: "Кезең",
    action: "Әрекет",
    who: "Кім",
    target: "Кімге",
    details: "Толығырақ",
    birth: "Туған күні",
    lastLogin: "Соңғы кіру",
    level: "Деңгей",
    payments: "Жазылым төлемдері",
    lessons: "Сабақтар",
    warning: "Назар аударыңыз",
    saved: "Дайын",
    confirmBlock: "Бұл адамды бұғаттау керек пе? Ол барлық сессиялардан бірден шығады.",
    ov: {
      users: "Аккаунттар",
      students: "Оқушылар",
      tutors: "Оқытушылар",
      tutorApplicants: "Оқытушы өтінімдері",
      tutorsWithPaidSubscription: "Жазылымы төленген",
      upcomingLessons: "Алдағы сабақтар",
      lessonsCompleted30d: "30 күндегі сабақтар",
      lessonsMarkedPaid30d: "30 күнде «төледім» белгісі",
      subscriptionRevenue30dKzt: "30 күндегі жазылымдар, ₸",
    },
    tutorStatus: { applicant: "өтінім", approved: "мақұлданған", suspended: "тоқтатылған", disabled: "өшірілген" },
    logNote: "Әр әрекет және адам карточкасын әр қарау журналға жазылады.",
  },
};
type Tx = (typeof T)["ru"];
type Tab = keyof Tx["tabs"];

const dt = (iso: string | null, lang: Locale, time = true) =>
  iso
    ? new Date(iso).toLocaleString(lang === "kk" ? "kk-KZ" : "ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        ...(time ? { hour: "2-digit", minute: "2-digit" } : {}),
        timeZone: "Asia/Almaty",
      })
    : "—";
const kzt = (n: number | null) => (n == null ? "—" : `${n.toLocaleString("ru-RU")} ₸`);

// ---------------------------------------------------------------- the app

export function AdminApp({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [gate, setGate] = useState<"loading" | "ok" | "signed_out" | "not_found" | "reauth">("loading");
  const [tab, setTab] = useState<Tab>("status");
  const [openUser, setOpenUser] = useState<string | null>(null);

  useEffect(() => {
    api<Overview>("/admin/overview")
      .then(() => setGate("ok"))
      .catch((err) => {
        if (err instanceof ApiError && err.status === 401) setGate("signed_out");
        else if (err instanceof ApiError && err.code === "reauth_required") setGate("reauth");
        else setGate("not_found");
      });
  }, []);

  async function relogin() {
    await api("/auth/logout", { body: {} }).catch(() => undefined);
    location.href = href(lang, "/login");
  }

  if (gate === "loading") return <div className="min-h-dvh bg-page" />;
  if (gate !== "ok") {
    return (
      <div className="grid min-h-dvh place-items-center bg-page p-6">
        <div className="max-w-md rounded-3xl bg-background p-6 text-center shadow-soft">
          <p className="text-sm">{gate === "reauth" ? t.reauth : gate === "signed_out" ? t.signedOut : t.notFound}</p>
          <div className="mt-4 flex justify-center gap-2">
            {gate === "reauth" && (
              <button className={buttonVariants()} onClick={relogin}>
                {t.relogin}
              </button>
            )}
            {gate === "signed_out" && (
              <Link className={buttonVariants()} href={href(lang, "/login")}>
                {t.login}
              </Link>
            )}
            <Link className={buttonVariants({ variant: "outline" })} href={href(lang)}>
              {t.toSite}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-page">
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
          <Logo lang={lang} to="/admin" />
          <span className="rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-semibold text-destructive">{t.title}</span>
          <nav className="ml-2 flex flex-1 gap-1 overflow-x-auto">
            {(Object.keys(t.tabs) as Tab[]).map((k) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={cn("rounded-full px-3 py-1.5 text-sm whitespace-nowrap", tab === k ? "bg-brand text-white" : "text-muted-foreground hover:bg-muted")}
              >
                {t.tabs[k]}
              </button>
            ))}
          </nav>
          <button className="text-sm text-muted-foreground hover:text-foreground" onClick={relogin}>
            {t.logout}
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        {tab === "status" && <PlatformStatusTab lang={lang} />}
        {tab === "analytics" && <AnalyticsTab lang={lang} />}
        {tab === "overview" && <OverviewTab t={t} />}
        {tab === "users" && <UsersTab t={t} lang={lang} onOpen={setOpenUser} />}
        {tab === "tutors" && <TutorsTab t={t} lang={lang} onOpen={setOpenUser} />}
        {tab === "lessons" && <LessonsTab t={t} lang={lang} onOpen={setOpenUser} />}
        {tab === "complaints" && <ComplaintsTab t={AT[lang]} lang={lang} onOpen={setOpenUser} />}
        {tab === "payments" && <PaymentsTab t={t} lang={lang} onOpen={setOpenUser} />}
        {tab === "requests" && <DataRequestsTab t={AT[lang]} lang={lang} onOpen={setOpenUser} />}
        {tab === "log" && <LogTab t={t} lang={lang} onOpen={setOpenUser} />}
      </main>
      {openUser && <UserPanel key={openUser} id={openUser} t={t} lang={lang} onClose={() => setOpenUser(null)} />}
    </div>
  );
}

function useLoad<V>(path: string) {
  const [data, setData] = useState<V | null>(null);
  const [error, setError] = useState<unknown>(null);
  const reload = useCallback(() => {
    api<V>(path).then(setData, setError);
  }, [path]);
  useEffect(reload, [reload]);
  return { data, error, reload };
}

function Box({ children, className }: { children: React.ReactNode; className?: string }) {
  return <section className={cn("rounded-3xl bg-background p-5 shadow-soft", className)}>{children}</section>;
}

function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-xs text-muted-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-2 py-2 font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y">{children}</tbody>
      </table>
    </div>
  );
}
const td = "px-2 py-2 align-top";

function PersonLink({ p, onOpen }: { p: Person | null; onOpen: (id: string) => void }) {
  if (!p) return <span>—</span>;
  return (
    <button className="font-medium text-brand hover:underline" onClick={() => onOpen(p.id)}>
      {p.displayName || p.id.slice(0, 8)}
    </button>
  );
}

function Err({ error, lang }: { error: unknown; lang: Locale }) {
  return error ? <p className="rounded-2xl bg-destructive/10 p-3 text-sm text-destructive">{errorText(error, lang)}</p> : null;
}

// ---------------------------------------------------------------- tabs

function OverviewTab({ t }: { t: Tx }) {
  const { data } = useLoad<Overview>("/admin/overview");
  if (!data) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {(Object.keys(t.ov) as (keyof Tx["ov"])[]).map((k) => (
        <Box key={k}>
          <p className="text-sm text-muted-foreground">{t.ov[k]}</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums">{data[k].toLocaleString("ru-RU")}</p>
        </Box>
      ))}
    </div>
  );
}

function UsersTab({ t, lang, onOpen }: { t: Tx; lang: Locale; onOpen: (id: string) => void }) {
  const [q, setQ] = useState("");
  const [role, setRole] = useState("");
  const [query, setQuery] = useState("/admin/users");
  const { data, error } = useLoad<{ items: AdminUser[] }>(query);
  return (
    <Box>
      <form
        className="mb-4 flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const p = new URLSearchParams({ ...(q.trim() ? { q: q.trim() } : {}), ...(role ? { role } : {}) });
          setQuery(`/admin/users${p.size ? `?${p}` : ""}`);
        }}
      >
        <input className="h-10 min-w-60 flex-1 rounded-xl border px-3 text-sm" placeholder={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="h-10 rounded-xl border px-3 text-sm" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="">{t.all}</option>
          {["student", "tutor", "methodist", "admin"].map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
        <button className={buttonVariants()}>{t.find}</button>
      </form>
      <Err error={error} lang={lang} />
      <Table head={[t.name, t.contact, t.roles, t.status, t.created]}>
        {data?.items.map((u) => (
          <tr key={u.id}>
            <td className={td}>
              <PersonLink p={u} onOpen={onOpen} />
            </td>
            <td className={td}>
              {u.email}
              {u.phone && <div className="text-xs text-muted-foreground">{u.phone}</div>}
            </td>
            <td className={td}>{u.roles.join(", ")}</td>
            <td className={cn(td, u.status !== "active" && "text-destructive")}>{u.status}</td>
            <td className={td}>{dt(u.createdAt, lang, false)}</td>
          </tr>
        ))}
      </Table>
      {data?.items.length === 0 && <p className="p-3 text-sm text-muted-foreground">{t.empty}</p>}
    </Box>
  );
}

function TutorsTab({ t, lang, onOpen }: { t: Tx; lang: Locale; onOpen: (id: string) => void }) {
  const { data, error } = useLoad<{ items: (AdminUser & { tutor: AdminTutor; lessonsCompleted: number })[] }>("/admin/tutors");
  return (
    <Box>
      <Err error={error} lang={lang} />
      <Table head={[t.name, t.contact, t.status, t.price, t.kaspi, t.sub, t.lessonsDone]}>
        {data?.items.map((u) => (
          <tr key={u.id}>
            <td className={td}>
              <PersonLink p={u} onOpen={onOpen} />
            </td>
            <td className={td}>{u.email ?? u.phone}</td>
            <td className={td}>
              <span className={cn("rounded-full px-2 py-0.5 text-xs", u.tutor.status === "approved" ? "bg-mint-soft text-success" : "bg-sun-soft")}>{t.tutorStatus[u.tutor.status]}</span>
            </td>
            <td className={td}>{kzt(u.tutor.lessonPriceKzt)}</td>
            <td className={td}>
              {u.tutor.kaspiPhone ?? "—"}
              {u.tutor.kaspiPayUrl && <div className="text-xs text-muted-foreground">Kaspi Pay</div>}
            </td>
            <td className={cn(td, !u.tutor.subscriptionActive && "text-destructive")}>{dt(u.tutor.subscriptionPaidUntil, lang, false)}</td>
            <td className={td}>{u.lessonsCompleted}</td>
          </tr>
        ))}
      </Table>
      {data?.items.length === 0 && <p className="p-3 text-sm text-muted-foreground">{t.empty}</p>}
    </Box>
  );
}

function LessonRows({ items, t, lang, onOpen, onChanged }: { items: AdminBooking[]; t: Tx; lang: Locale; onOpen: (id: string) => void; onChanged?: () => void }) {
  return (
    <Table head={[t.when, t.student, t.tutor, t.status, t.paid, t.received, ""]}>
      {items.map((b) => (
        <tr key={b.id}>
          <td className={td}>{dt(b.startsAt, lang)}</td>
          <td className={td}>
            <PersonLink p={b.student} onOpen={onOpen} />
          </td>
          <td className={td}>
            <PersonLink p={b.tutor} onOpen={onOpen} />
          </td>
          <td className={td}>
            {b.status}
            {b.lateCancel && " (late)"}
          </td>
          <td className={td}>{b.studentPaidAt ? `✓ ${dt(b.studentPaidAt, lang)}` : "—"}</td>
          <td className={td}>{b.tutorReceivedAt ? `✓ ${dt(b.tutorReceivedAt, lang)}` : "—"}</td>
          <td className={td}>{onChanged && (b.status === "booked" || b.status === "in_progress") && <CancelLessonButton bookingId={b.id} t={AT[lang]} lang={lang} onDone={onChanged} />}</td>
        </tr>
      ))}
    </Table>
  );
}

const TC = {
  ru: {
    title: "Тестовый видеоурок",
    note: "Урок начинается сразу, без расписания. Не считается пропуском и не даёт преподавателю предупреждения. Урок появится у обоих в «Мои уроки», и обоим сразу придёт письмо со своей ссылкой на урок.",
    tutor: "Email или телефон преподавателя",
    student: "Email или телефон ученика",
    start: "Начать сейчас",
    ready: "Готово. Комната открыта до",
    studentLink: "Ссылка ученика",
    tutorLink: "Ссылка преподавателя",
    open: "Войти",
    copy: "Копировать",
    copied: "Скопировано",
  },
  kk: {
    title: "Сынақ бейнесабақ",
    note: "Сабақ кестесіз бірден басталады. Өткізіп алу болып саналмайды, оқытушыға ескерту берілмейді. Сабақ екеуінің «Сабақтарым» бөлімінде шығады, екеуіне де бірден өз сілтемесі бар хат келеді.",
    tutor: "Оқытушының email-ы немесе телефоны",
    student: "Оқушының email-ы немесе телефоны",
    start: "Қазір бастау",
    ready: "Дайын. Бөлме ашық:",
    studentLink: "Оқушы сілтемесі",
    tutorLink: "Оқытушы сілтемесі",
    open: "Кіру",
    copy: "Көшіру",
    copied: "Көшірілді",
  },
} as const;

/** Admin: a lesson between a tutor and a student that starts right now, to test the video call without booking. */
function TestCallBox({ lang, onCreated }: { lang: Locale; onCreated: () => void }) {
  const t = TC[lang];
  const [tutor, setTutor] = useState("");
  const [student, setStudent] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const [made, setMade] = useState<{ id: string; closesAt: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  async function start() {
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ id: string; closesAt: string }>("/admin/test-lesson", { body: { tutor: tutor.trim(), student: student.trim(), startInMin: 0 } });
      setMade(r);
      onCreated();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }
  const links = made
    ? [
        { label: t.studentLink, path: href(lang, `/app/room/${made.id}/check`) },
        { label: t.tutorLink, path: href(lang, `/tutor/room/${made.id}`) },
      ]
    : [];
  return (
    <div className="mb-5 rounded-2xl border border-brand/30 bg-brand/5 p-4">
      <h3 className="font-semibold">🎥 {t.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{t.note}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <input className="h-10 min-w-60 flex-1 rounded-xl border bg-background px-3 text-sm" placeholder={t.tutor} value={tutor} onChange={(e) => setTutor(e.target.value)} />
        <input className="h-10 min-w-60 flex-1 rounded-xl border bg-background px-3 text-sm" placeholder={t.student} value={student} onChange={(e) => setStudent(e.target.value)} />
        <button className={buttonVariants()} disabled={busy || tutor.trim().length < 3 || student.trim().length < 3} onClick={start}>
          {t.start}
        </button>
      </div>
      <div className="mt-2">
        <Err error={error} lang={lang} />
      </div>
      {made && (
        <div className="mt-3 space-y-2 text-sm">
          <p>
            {t.ready} {dt(made.closesAt, lang)}
          </p>
          {links.map((l) => (
            <div key={l.path} className="flex flex-wrap items-center gap-2">
              <span className="w-44 text-muted-foreground">{l.label}</span>
              <Link className={buttonVariants({ size: "sm" })} href={l.path} target="_blank">
                {t.open}
              </Link>
              <button
                className={buttonVariants({ size: "sm", variant: "outline" })}
                onClick={() => {
                  void navigator.clipboard?.writeText(location.origin + l.path);
                  setCopied(l.path);
                }}
              >
                {copied === l.path ? t.copied : t.copy}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function LessonsTab({ t, lang, onOpen }: { t: Tx; lang: Locale; onOpen: (id: string) => void }) {
  const [when, setWhen] = useState<"upcoming" | "past">("upcoming");
  const { data, error, reload } = useLoad<{ items: AdminBooking[] }>(`/admin/bookings?when=${when}`);
  return (
    <Box>
      <TestCallBox lang={lang} onCreated={reload} />
      <div className="mb-3 flex gap-1">
        {(["upcoming", "past"] as const).map((w) => (
          <button key={w} onClick={() => setWhen(w)} className={cn("rounded-full px-3 py-1 text-sm", when === w ? "bg-brand text-white" : "bg-muted")}>
            {t[w]}
          </button>
        ))}
      </div>
      <Err error={error} lang={lang} />
      {data && <LessonRows items={data.items} t={t} lang={lang} onOpen={onOpen} onChanged={reload} />}
      {data?.items.length === 0 && <p className="p-3 text-sm text-muted-foreground">{t.empty}</p>}
    </Box>
  );
}

function PaymentsTab({ t, lang, onOpen }: { t: Tx; lang: Locale; onOpen: (id: string) => void }) {
  const { data, error } = useLoad<{ items: (AdminPayment & { tutor: Person })[] }>("/admin/subscription-payments");
  return (
    <Box>
      <Err error={error} lang={lang} />
      <Table head={[t.created, t.tutor, t.amount, t.months, t.method, t.period, t.note]}>
        {data?.items.map((p) => (
          <tr key={p.id}>
            <td className={td}>{dt(p.createdAt, lang)}</td>
            <td className={td}>
              <PersonLink p={p.tutor} onOpen={onOpen} />
            </td>
            <td className={td}>{kzt(p.amountKzt)}</td>
            <td className={td}>{p.months}</td>
            <td className={td}>{p.method === "trial" ? t.trial : t.manual}</td>
            <td className={td}>
              {dt(p.periodFrom, lang, false)} → {dt(p.periodTo, lang, false)}
            </td>
            <td className={td}>{p.note ?? ""}</td>
          </tr>
        ))}
      </Table>
      {data?.items.length === 0 && <p className="p-3 text-sm text-muted-foreground">{t.empty}</p>}
    </Box>
  );
}

function LogTab({ t, lang, onOpen }: { t: Tx; lang: Locale; onOpen: (id: string) => void }) {
  const { data, error } = useLoad<{ items: Audit[] }>("/admin/audit-log");
  return (
    <Box>
      <p className="mb-3 text-sm text-muted-foreground">{t.logNote}</p>
      <Err error={error} lang={lang} />
      <Table head={[t.when, t.who, t.action, t.target, t.details]}>
        {data?.items.map((a) => (
          <tr key={a.id}>
            <td className={td}>{dt(a.createdAt, lang)}</td>
            <td className={td}>{a.admin ? <PersonLink p={a.admin} onOpen={onOpen} /> : "server"}</td>
            <td className={cn(td, "font-mono text-xs")}>{a.action}</td>
            <td className={td}>
              <PersonLink p={a.target} onOpen={onOpen} />
            </td>
            <td className={td}>
              <AuditDetails details={a.details} t={AT[lang]} />
            </td>
          </tr>
        ))}
      </Table>
    </Box>
  );
}

// ---------------------------------------------------------------- one person

function UserPanel({ id, t, lang, onClose }: { id: string; t: Tx; lang: Locale; onClose: () => void }) {
  const [d, setD] = useState<Detail | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sub, setSub] = useState({ months: "1", amount: "", method: "manual" as "manual" | "trial", note: "" });

  useEffect(() => {
    api<Detail>(`/admin/users/${id}`).then(setD, setError);
  }, [id]);

  const at: ATx = AT[lang];
  const reload = (text: string) => {
    api<Detail>(`/admin/users/${id}`).then(setD, setError);
    setMsg(text);
  };

  async function run(path: string, body: unknown, after?: (r: unknown) => void, rethrow = false) {
    setBusy(true);
    setError(null);
    setMsg(null);
    try {
      const r = await api<Detail | { detail: Detail; warning: string | null }>(path, { body });
      if ("detail" in r) {
        setD(r.detail);
        setMsg(r.warning ? `${t.warning}: ${r.warning}` : t.saved);
      } else {
        setD(r);
        setMsg(t.saved);
      }
      after?.(r);
    } catch (err) {
      if (rethrow) throw err;
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  const u = d?.user;
  const months = Number(sub.months) || 1;
  const priceFor = (m: number) => (d ? m * 14_673 : 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={onClose}>
      <aside className="h-full w-full max-w-2xl overflow-y-auto bg-page p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-xl font-semibold">{u?.displayName ?? "…"}</h2>
          <button className={buttonVariants({ variant: "outline" })} onClick={onClose}>
            {t.close}
          </button>
        </div>
        <Err error={error} lang={lang} />
        {msg && <p className="mt-3 rounded-2xl bg-mint-soft p-3 text-sm text-success">{msg}</p>}
        {u && d && (
          <div className="mt-4 space-y-4">
            <Box>
              <dl className="grid grid-cols-[10rem_1fr] gap-x-3 gap-y-1.5 text-sm">
                <dt className="text-muted-foreground">Email</dt>
                <dd>{u.email ?? "—"}</dd>
                <dt className="text-muted-foreground">{t.contact}</dt>
                <dd>{u.phone ?? "—"}</dd>
                <dt className="text-muted-foreground">{t.roles}</dt>
                <dd>{u.roles.join(", ")}</dd>
                <dt className="text-muted-foreground">{t.status}</dt>
                <dd className={cn(u.status !== "active" && "text-destructive")}>
                  {u.status}
                  {u.blockedReason && ` — ${u.blockedReason}`}
                </dd>
                <dt className="text-muted-foreground">{t.birth}</dt>
                <dd>{u.birthDate ?? "—"}</dd>
                <dt className="text-muted-foreground">{t.created}</dt>
                <dd>{dt(u.createdAt, lang)}</dd>
                <dt className="text-muted-foreground">{t.lastLogin}</dt>
                <dd>{dt(u.lastLoginAt, lang)}</dd>
                {d.student && (
                  <>
                    <dt className="text-muted-foreground">{t.level}</dt>
                    <dd>{d.student.level ?? "—"}</dd>
                  </>
                )}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                {["student", "tutor", "methodist", "admin"].map((r) => {
                  const has = u.roles.includes(r);
                  return (
                    <button
                      key={r}
                      disabled={busy}
                      className={cn(buttonVariants({ variant: "outline" }), "h-8 text-xs")}
                      onClick={() => run(`/admin/users/${id}/roles`, { role: r, granted: !has })}
                    >
                      {has ? t.revoke : t.grant}: {r}
                    </button>
                  );
                })}
                {u.status === "blocked" ? (
                  <button disabled={busy} className={cn(buttonVariants({ variant: "outline" }), "h-8 text-xs")} onClick={() => run(`/admin/users/${id}/unblock`, {})}>
                    {t.unblock}
                  </button>
                ) : (
                  <ConfirmAction
                    t={at}
                    lang={lang}
                    title={t.block}
                    text={t.confirmBlock}
                    reasonLabel={t.blockReason}
                    minReason={0}
                    onConfirm={(reason) => run(`/admin/users/${id}/block`, reason ? { reason } : {}, undefined, true)}
                    trigger={(o) => (
                      <button disabled={busy} className={cn(buttonVariants({ variant: "outline" }), "h-8 text-xs text-destructive")} onClick={o}>
                        {t.block}
                      </button>
                    )}
                  />
                )}
                {u.status !== "deleting" && <DeleteOnRequest id={id} t={at} lang={lang} onDone={(text) => reload(text)} />}
              </div>
            </Box>

            {d.tutor && (
              <Box>
                <h3 className="font-semibold">
                  {t.tutor} · <span className="font-normal">{t.tutorStatus[d.tutor.status]}</span>
                </h3>
                <dl className="mt-2 grid grid-cols-[10rem_1fr] gap-x-3 gap-y-1.5 text-sm">
                  <dt className="text-muted-foreground">{t.price}</dt>
                  <dd>{kzt(d.tutor.lessonPriceKzt)}</dd>
                  <dt className="text-muted-foreground">Kaspi</dt>
                  <dd>{d.tutor.kaspiPhone ?? "—"}</dd>
                  <dt className="text-muted-foreground">Kaspi Pay</dt>
                  <dd className="break-all">{d.tutor.kaspiPayUrl ?? "—"}</dd>
                  <dt className="text-muted-foreground">{t.sub}</dt>
                  <dd className={cn(!d.tutor.subscriptionActive && "text-destructive")}>{dt(d.tutor.subscriptionPaidUntil, lang, false)}</dd>
                </dl>
                {d.tutor.bio && <p className="mt-2 text-sm text-muted-foreground">{d.tutor.bio}</p>}
                <DocumentCheck id={id} check={d.tutor.documentCheck} t={at} lang={lang} onDone={(r) => { setD(r as Detail); setMsg(t.saved); }} />
                <div className="mt-3 flex flex-wrap gap-2">
                  {(
                    [
                      ["approved", t.approve],
                      ["suspended", t.suspend],
                      ["disabled", t.disable],
                      ["applicant", t.toApplicant],
                    ] as const
                  )
                    .filter(([s]) => s !== d.tutor!.status)
                    .map(([s, label]) => (
                      <button key={s} disabled={busy} className={cn(buttonVariants({ variant: s === "approved" ? "default" : "outline" }), "h-8 text-xs")} onClick={() => run(`/admin/tutors/${id}/status`, { status: s })}>
                        {label}
                      </button>
                    ))}
                </div>
                <form
                  className="mt-4 grid gap-2 rounded-2xl bg-page p-3 sm:grid-cols-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const amount = sub.method === "trial" ? 0 : Number(sub.amount || priceFor(months));
                    run(`/admin/tutors/${id}/subscription`, { months, amountKzt: amount, method: sub.method, ...(sub.note.trim() ? { note: sub.note.trim() } : {}) }, () =>
                      setSub({ months: "1", amount: "", method: "manual", note: "" }),
                    );
                  }}
                >
                  <p className="text-sm font-medium sm:col-span-4">{t.addPayment}</p>
                  <label className="text-xs">
                    {t.method}
                    <select className="mt-1 h-9 w-full rounded-xl border px-2 text-sm" value={sub.method} onChange={(e) => setSub({ ...sub, method: e.target.value as "manual" | "trial" })}>
                      <option value="manual">{t.manual}</option>
                      <option value="trial">{t.trial}</option>
                    </select>
                  </label>
                  <label className="text-xs">
                    {t.months}
                    <input className="mt-1 h-9 w-full rounded-xl border px-2 text-sm" inputMode="numeric" value={sub.months} onChange={(e) => setSub({ ...sub, months: e.target.value.replace(/\D/g, "") })} />
                  </label>
                  <label className="text-xs">
                    {t.amount}
                    <input
                      className="mt-1 h-9 w-full rounded-xl border px-2 text-sm"
                      inputMode="numeric"
                      disabled={sub.method === "trial"}
                      placeholder={String(priceFor(months))}
                      value={sub.method === "trial" ? "0" : sub.amount}
                      onChange={(e) => setSub({ ...sub, amount: e.target.value.replace(/\D/g, "") })}
                    />
                  </label>
                  <button disabled={busy} className={cn(buttonVariants(), "h-9 self-end")}>
                    {t.record}
                  </button>
                  <input className="h-9 rounded-xl border px-2 text-sm sm:col-span-4" placeholder={t.note} value={sub.note} onChange={(e) => setSub({ ...sub, note: e.target.value })} />
                </form>
                {d.subscriptionPayments.length > 0 && (
                  <div className="mt-3">
                    <p className="mb-1 text-sm font-medium">{t.payments}</p>
                    <ul className="space-y-1 text-sm">
                      {d.subscriptionPayments.map((p) => (
                        <li key={p.id}>
                          {dt(p.createdAt, lang, false)} · {p.method === "trial" ? t.trial : kzt(p.amountKzt)} · {p.months} · {dt(p.periodFrom, lang, false)} → {dt(p.periodTo, lang, false)}
                          {p.note && <span className="text-muted-foreground"> · {p.note}</span>}
                          {p.method === "manual" && p.amountKzt > 0 && <RefundButton paymentId={p.id} amountKzt={p.amountKzt} t={at} lang={lang} onDone={reload} />}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Box>
            )}

            <Box>
              <h3 className="mb-2 font-semibold">{t.lessons}</h3>
              {d.lessons.length ? <LessonRows items={d.lessons} t={t} lang={lang} onOpen={() => undefined} onChanged={() => reload(t.saved)} /> : <p className="text-sm text-muted-foreground">{t.empty}</p>}
            </Box>
            <ConsentHistory id={id} t={at} lang={lang} />
            <ViewAsBlock id={id} t={at} lang={lang} />
          </div>
        )}
      </aside>
    </div>
  );
}
