"use client";

import { AdminHome, type Overview } from "./admin-home";
import { bookingWord, WORDS } from "./admin-text";
import { ROLES, ROLE_T, RoleChips, RolesCard } from "./person-access";
import { PlatformStatusTab } from "@/components/admin/platform-status";
import { GiftsTab, StudentTags } from "@/components/admin/gifts-tab";
import { AnalyticsTab } from "@/components/admin/analytics-tab";
import { useCallback, useEffect, useState } from "react";
import {
  ActivityIcon, CalendarDaysIcon, ChartColumnIcon, FileTextIcon, GiftIcon, HouseIcon, MenuIcon, MessageSquareWarningIcon, PresentationIcon,
  RocketIcon, ShieldCheckIcon, UsersIcon, WalletIcon, type LucideIcon,
} from "lucide-react";
import { SwipeDrawer } from "@/components/admin/swipe-drawer";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type StudentPlan } from "@/lib/api/client";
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
type AdminPayment = { id: string; amountKzt: number; months: number; method: "manual" | "trial" | "refund"; periodFrom: string; periodTo: string; note: string | null; createdAt: string };
type PlanPayment = Omit<AdminPayment, "months"> & { lessons: number; clubPasses: number };
type PlanOrder = NonNullable<StudentPlan["order"]> & { id: string; student: Person; email: string | null };
type Detail = {
  user: AdminUser & { birthDate: string | null; lastLoginAt: string | null; blockedReason: string | null };
  student: { level: string | null; explainLang: string; goals: string[]; onboardingCompletedAt: string | null } | null;
  tutor: AdminTutor | null;
  lessons: AdminBooking[];
  subscriptionPayments: AdminPayment[];
  plan: StudentPlan | null;
  planPayments: PlanPayment[];
};
type Audit = { id: string; action: string; admin: Person | null; target: Person | null; details: Record<string, unknown> | null; createdAt: string };

// ---------------------------------------------------------------- texts

const T = {
  ru: {
    title: "Админ-панель",
    tabs: { status: "Статус платформы", analytics: "Аналитика", overview: "Главная", security: "Безопасность и бэкапы", users: "Люди", tutors: "Преподаватели", lessons: "Уроки", complaints: "Жалобы", payments: "Оплаты", gifts: "Бесплатные уроки", requests: "Запросы данных", log: "Журнал" },
    groups: { home: "", people: "Люди", ops: "Уроки и деньги", site: "Сайт" },
    about: {
      overview: "Что ждёт вашего решения и главные цифры школы.",
      users: "Все, кто зарегистрировался. Нажмите на человека, чтобы дать роль, записать оплату или закрыть доступ.",
      tutors: "Кого видят ученики, а кого нет и почему. Нажмите на преподавателя, чтобы одобрить или продлить подписку.",
      lessons: "Назначенные и прошедшие уроки. Здесь можно отменить урок или сразу начать тестовый звонок.",
      payments: "Оплаты учеников, которые нужно сверить с Kaspi, и подписки преподавателей.",
      gifts: "Подарите уроки с Асель всем, по условиям или выбранным людям.",
      complaints: "Прочитайте обе стороны, напишите решение. Его увидят оба.",
      status: "Что готово к запуску, что осталось, и работает ли сайт сейчас.",
      analytics: "Посетители, клики, возвраты, доходы и расходы.",
      security: "Работают ли сейчас сервер, почта, видео и вход.",
      requests: "Кто попросил выгрузить или удалить свои данные. Сайт делает это сам, здесь видно, когда.",
      log: "Кто из админов что сделал и когда.",
    },
    notFound: "Страница не найдена.",
    signedOut: "Войдите в аккаунт администратора.",
    reauth: "Для админ-панели нужен свежий вход (сессия администратора — 12 часов). Выйдите и войдите снова.",
    relogin: "Выйти и войти снова",
    login: "Войти",
    toSite: "На сайт",
    logout: "Выйти",
    menu: "Меню",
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
    addPayment: "Записать оплату",
    studentPlan: "Уроки с Асель",
    left: "Осталось уроков: {n}, пропусков: {p}",
    set: "Набор",
    lessonsShort: "ур.",
    toCheck: "Проверить оплату в Kaspi",
    toCheckHint: "Найдите код в Kaspi Pay: История → Оплачено. Сверьте сумму и подтвердите — уроки откроются сразу.",
    toCheckEmpty: "Новых оплат для проверки нет.",
    picked: "Выбрали набор, но ещё не нажали «Я оплатил»",
    cameIn: "Пришло, ₸",
    confirm: "Подтвердить",
    notFoundPay: "Не найдена",
    confirmed: "Готово: уроки открыты.",
    rejected: "Ученику отправлено письмо, что оплата не найдена.",
    tutorPayments: "Подписки преподавателей",
    planStatus: { trial: "Пробный период до", active: "Действует до", expiring: "Скоро закончится", paused: "На паузе с" },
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
    account: "Данные аккаунта",
    closeAccess: "Закрыть доступ",
    birth: "Дата рождения",
    lastLogin: "Последний вход",
    level: "Уровень",
    payments: "Оплаты подписки",
    lessons: "Уроки",
    warning: "Внимание",
    saved: "Готово",
    confirmBlock: "Заблокировать этого человека? Он сразу выйдет из всех сессий.",
    tutorStatus: { applicant: "заявка", approved: "одобрен", suspended: "приостановлен", disabled: "отключён" },
    showViews: "Показать и просмотры карточек",
    server: "Сайт",
    seenBy: "Видят ученики",
    seen: "Да",
    why: { role: "нет роли", account: "аккаунт закрыт", approve: "не одобрен", sub: "нет подписки" },
    tFilter: { all: "Все", seen: "Видны ученикам", hidden: "Не видны", applicant: "Заявки" },
    noPrice: "не указана",
    emptyUsers: "Никого не нашли. Проверьте написание или выберите «Все роли».",
    emptyLessons: { upcoming: "Будущих уроков пока нет.", past: "Прошедших уроков пока нет." },
  },
  kk: {
    title: "Әкімші панелі",
    tabs: { status: "Платформа күйі", analytics: "Аналитика", overview: "Басты бет", security: "Қауіпсіздік және бэкап", users: "Адамдар", tutors: "Оқытушылар", lessons: "Сабақтар", complaints: "Шағымдар", payments: "Төлемдер", gifts: "Тегін сабақтар", requests: "Деректер сұраулары", log: "Журнал" },
    groups: { home: "", people: "Адамдар", ops: "Сабақтар мен ақша", site: "Сайт" },
    about: {
      overview: "Сіздің шешіміңізді күтетін істер және мектептің негізгі сандары.",
      users: "Тіркелгендердің бәрі. Рөл беру, төлем жазу немесе қолжетімділікті жабу үшін адамды басыңыз.",
      tutors: "Оқушылар кімді көреді, кімді көрмейді және неге. Мақұлдау немесе жазылымды ұзарту үшін оқытушыны басыңыз.",
      lessons: "Белгіленген және өткен сабақтар. Мұнда сабақты тоқтатуға немесе сынақ қоңырауын бірден бастауға болады.",
      payments: "Kaspi-мен салыстыру керек оқушы төлемдері және оқытушылардың жазылымдары.",
      gifts: "Әсельмен сабақтарды бәріне, шарт бойынша немесе таңдалған адамдарға сыйлаңыз.",
      complaints: "Екі жақты да оқып, шешім жазыңыз. Оны екеуі де көреді.",
      status: "Іске қосуға не дайын, не қалды және сайт қазір жұмыс істеп тұр ма.",
      analytics: "Келушілер, басулар, қайта оралу, кіріс пен шығыс.",
      security: "Сервер, пошта, бейне және кіру қазір жұмыс істеп тұр ма.",
      requests: "Деректерін жүктеуді немесе жоюды кім сұрады. Мұны сайт өзі орындайды, мұнда қашан екені көрінеді.",
      log: "Қай әкімші не істеді және қашан.",
    },
    notFound: "Бет табылмады.",
    signedOut: "Әкімші аккаунтына кіріңіз.",
    reauth: "Әкімші панеліне жаңа кіру керек (әкімші сессиясы — 12 сағат). Шығып, қайта кіріңіз.",
    relogin: "Шығып, қайта кіру",
    login: "Кіру",
    toSite: "Сайтқа",
    logout: "Шығу",
    menu: "Мәзір",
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
    addPayment: "Төлемді жазу",
    studentPlan: "Әсельмен сабақтар",
    left: "Қалған сабақ: {n}, рұқсат: {p}",
    set: "Жинақ",
    lessonsShort: "саб.",
    toCheck: "Kaspi-ден төлемді тексеру",
    toCheckHint: "Kaspi Pay-ден кодты табыңыз: Тарих → Төленген. Соманы салыстырып, растаңыз — сабақтар бірден ашылады.",
    toCheckEmpty: "Тексеретін жаңа төлем жоқ.",
    picked: "Жинақ таңдады, бірақ «Мен төледім» батырмасын әлі баспады",
    cameIn: "Түскені, ₸",
    confirm: "Растау",
    notFoundPay: "Табылмады",
    confirmed: "Дайын: сабақтар ашылды.",
    rejected: "Оқушыға төлем табылмағаны туралы хат жіберілді.",
    tutorPayments: "Оқытушылардың жазылымдары",
    planStatus: { trial: "Сынақ кезеңі аяқталады", active: "Төленген мерзім аяқталады", expiring: "Жақында аяқталады", paused: "Тоқтаған күні" },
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
    account: "Аккаунт деректері",
    closeAccess: "Қолжетімділікті жабу",
    birth: "Туған күні",
    lastLogin: "Соңғы кіру",
    level: "Деңгей",
    payments: "Жазылым төлемдері",
    lessons: "Сабақтар",
    warning: "Назар аударыңыз",
    saved: "Дайын",
    confirmBlock: "Бұл адамды бұғаттау керек пе? Ол барлық сессиялардан бірден шығады.",
    tutorStatus: { applicant: "өтінім", approved: "мақұлданған", suspended: "тоқтатылған", disabled: "өшірілген" },
    showViews: "Карточка қарауларын да көрсету",
    server: "Сайт",
    seenBy: "Оқушылар көреді",
    seen: "Иә",
    why: { role: "рөлі жоқ", account: "аккаунт жабық", approve: "мақұлданбаған", sub: "жазылым жоқ" },
    tFilter: { all: "Бәрі", seen: "Оқушыларға көрінеді", hidden: "Көрінбейді", applicant: "Өтінімдер" },
    noPrice: "көрсетілмеген",
    emptyUsers: "Ешкім табылмады. Жазылуын тексеріңіз немесе «Барлық рөлдер» таңдаңыз.",
    emptyLessons: { upcoming: "Алдағы сабақтар әзірге жоқ.", past: "Өткен сабақтар әзірге жоқ." },
  },
};
type Tx = (typeof T)["ru"];
type Tab = keyof Tx["tabs"];
type GroupKey = keyof Tx["groups"];
const NAV_GROUPS: { key: GroupKey; items: Tab[] }[] = [
  { key: "home", items: ["overview"] },
  { key: "people", items: ["users", "tutors"] },
  { key: "ops", items: ["lessons", "payments", "gifts", "complaints"] },
  { key: "site", items: ["status", "analytics", "security", "requests", "log"] },
];
const ICONS: Record<Tab, LucideIcon> = {
  overview: HouseIcon, users: UsersIcon, tutors: PresentationIcon, lessons: CalendarDaysIcon, payments: WalletIcon, gifts: GiftIcon, complaints: MessageSquareWarningIcon,
  status: RocketIcon, analytics: ChartColumnIcon, security: ShieldCheckIcon, requests: FileTextIcon, log: ActivityIcon,
};
/** The open section lives in the address (#users): refresh, «back» and a saved link lead to the same place. */
const tabFromUrl = (): Tab => {
  const h = typeof location === "undefined" ? "" : location.hash.slice(1);
  return h in ICONS ? (h as Tab) : "overview";
};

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
  const [tab, setTabState] = useState<Tab>("overview");
  const [overview, setOverview] = useState<Overview | null>(null);
  const [userQuery, setUserQuery] = useState("");
  const [openUser, setOpenUser] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    api<Overview>("/admin/overview")
      .then((o) => {
        setOverview(o);
        setTabState(tabFromUrl());
        setGate("ok");
      })
      .catch((err) => {
        if (err instanceof ApiError && err.status === 401) setGate("signed_out");
        else if (err instanceof ApiError && err.code === "reauth_required") setGate("reauth");
        else setGate("not_found");
      });
  }, []);

  useEffect(() => {
    const onBack = () => {
      setOpenUser(null);
      setTabState(tabFromUrl());
    };
    addEventListener("popstate", onBack);
    return () => removeEventListener("popstate", onBack);
  }, []);
  // The counters in the menu and on the first screen stay fresh after an action.
  const refresh = () => void api<Overview>("/admin/overview").then(setOverview, () => undefined);
  function setTab(k: Tab, q = "") {
    setUserQuery(q);
    setTabState(k);
    if (location.hash.slice(1) !== k) history.pushState(null, "", `#${k}`);
    scrollTo({ top: 0 });
    refresh();
  }
  const waiting: Partial<Record<Tab, number>> = overview ? { payments: overview.planPaymentsToCheck, complaints: overview.openComplaints, tutors: overview.tutorApplicants } : {};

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

  const content = (
    <>
      {tab === "status" && <PlatformStatusTab lang={lang} />}
      {tab === "analytics" && <AnalyticsTab lang={lang} />}
      {tab === "security" && <SecurityTab lang={lang} />}
      {tab === "overview" && <AdminHome data={overview} lang={lang} go={setTab} onOpen={setOpenUser} onSearch={(q) => setTab("users", q)} />}
      {tab === "users" && <UsersTab key={userQuery} start={userQuery} t={t} lang={lang} onOpen={setOpenUser} />}
      {tab === "tutors" && <TutorsTab t={t} lang={lang} onOpen={setOpenUser} />}
      {tab === "lessons" && <LessonsTab t={t} lang={lang} onOpen={setOpenUser} />}
      {tab === "complaints" && <ComplaintsTab t={AT[lang]} lang={lang} onOpen={setOpenUser} />}
      {tab === "payments" && <PaymentsTab t={t} lang={lang} onOpen={setOpenUser} />}
      {tab === "gifts" && <GiftsTab lang={lang} onOpen={setOpenUser} />}
      {tab === "requests" && <DataRequestsTab t={AT[lang]} lang={lang} onOpen={setOpenUser} />}
      {tab === "log" && <LogTab t={t} lang={lang} onOpen={setOpenUser} />}
    </>
  );

  const nav = (onPick?: () => void) => (
    <nav className="flex-1 overflow-y-auto px-3 py-4">
      {NAV_GROUPS.map((g) => (
        <div key={g.key} className="mb-5">
          {t.groups[g.key] && <p className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground/70">{t.groups[g.key]}</p>}
          <div className="flex flex-col gap-0.5">
            {g.items.map((k) => {
              const Icon = ICONS[k];
              return (
                <button
                  key={k}
                  aria-current={tab === k ? "page" : undefined}
                  onClick={() => {
                    setTab(k);
                    onPick?.();
                  }}
                  className={cn(
                    "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm transition-colors md:py-2",
                    tab === k ? "bg-brand font-medium text-white" : "text-foreground/80 hover:bg-muted",
                  )}
                >
                  <Icon className="size-4.5 shrink-0 opacity-70" />
                  <span className="min-w-0 flex-1">{t.tabs[k]}</span>
                  {/* The same numbers are written out on «Главная». */}
                  {!!waiting[k] && (
                    <span aria-hidden className="grid h-5 min-w-5 place-items-center rounded-full bg-destructive px-1.5 text-xs font-semibold text-white tabular-nums">
                      {waiting[k]}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
  const brand = (
    <div className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <Logo lang={lang} to="/admin" />
      <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">{t.title}</span>
    </div>
  );
  const logout = (
    <button className="shrink-0 border-t px-4 py-3 text-left text-sm text-muted-foreground hover:text-foreground" onClick={relogin}>
      {t.logout}
    </button>
  );

  return (
    <div className="flex min-h-dvh bg-page">
      {/* Sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r bg-background/95 md:flex">
        {brand}
        {nav()}
        {logout}
      </aside>

      {/* Sidebar (phone): slides in from the left, follows the finger */}
      <SwipeDrawer open={menu} onOpenChange={setMenu} label={t.menu}>
        {brand}
        {nav(() => setMenu(false))}
        {logout}
      </SwipeDrawer>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar (phone) */}
        <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur md:hidden">
          <div className="flex h-14 items-center gap-2 px-2">
            <button
              type="button"
              aria-label={t.menu}
              aria-expanded={menu}
              onClick={() => setMenu(true)}
              className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-muted"
            >
              <MenuIcon className="size-6" />
            </button>
            <p className="min-w-0 flex-1 truncate text-base font-semibold">{t.tabs[tab]}</p>
            <span className="shrink-0 rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-semibold text-destructive">{t.title}</span>
          </div>
        </header>

        {/* Wide tables scroll inside their card instead of widening the page on phones. */}
        <main className="mx-auto w-full min-w-0 max-w-6xl px-4 py-6 [&_.grid>*]:min-w-0 [&_section]:min-w-0">
          <header className="mb-4 px-1">
            <h1 className="text-2xl font-semibold max-md:sr-only">{t.tabs[tab]}</h1>
            <p className="text-sm text-muted-foreground md:mt-1">{t.about[tab]}</p>
          </header>
          {content}
        </main>
      </div>
      {openUser && <UserPanel key={openUser} id={openUser} t={t} lang={lang} onClose={() => { setOpenUser(null); refresh(); }} />}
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
  return <section className={cn("min-w-0 rounded-3xl bg-background p-5 shadow-soft", className)}>{children}</section>;
}

function Table({ head, children }: { head: string[]; children: React.ReactNode }) {
  return (
    <div className="relative overflow-x-auto">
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

const chip = (on: boolean) => cn("min-h-9 rounded-full px-3 text-sm", on ? "bg-brand text-white" : "bg-muted hover:bg-muted-foreground/15");

/** The whole row opens the person; the name stays a real button for the keyboard. */
function PersonRow({ p, onOpen, children }: { p: Person; onOpen: (id: string) => void; children: React.ReactNode }) {
  return (
    <tr className="cursor-pointer hover:bg-muted/60" onClick={() => onOpen(p.id)}>
      <td className={td}>
        <button className="text-left font-medium text-brand hover:underline" onClick={(e) => { e.stopPropagation(); onOpen(p.id); }}>
          {p.displayName || p.id.slice(0, 8)}
        </button>
      </td>
      {children}
    </tr>
  );
}

function UsersTab({ t, lang, start, onOpen }: { t: Tx; lang: Locale; start: string; onOpen: (id: string) => void }) {
  const [q, setQ] = useState(start);
  const [role, setRole] = useState("");
  const url = (text: string, r: string) => {
    const p = new URLSearchParams({ limit: "200", ...(text.trim() ? { q: text.trim() } : {}), ...(r ? { role: r } : {}) });
    return `/admin/users?${p}`;
  };
  const [query, setQuery] = useState(() => url(start, ""));
  // The list follows the typing; «Найти» does it at once.
  useEffect(() => {
    const id = setTimeout(() => setQuery(url(q, role)), 350);
    return () => clearTimeout(id);
  }, [q, role]);
  const { data, error } = useLoad<{ items: AdminUser[] }>(query);
  return (
    <Box>
      <form
        className="mb-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setQuery(url(q, role));
        }}
      >
        <input className="h-10 min-w-0 flex-1 rounded-xl border px-3 text-sm" placeholder={t.search} aria-label={t.search} value={q} onChange={(e) => setQ(e.target.value)} />
        <button className={cn(buttonVariants(), "h-10")}>{t.find}</button>
      </form>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {["", ...ROLES].map((r) => (
          <button key={r} type="button" aria-pressed={role === r} onClick={() => setRole(r)} className={chip(role === r)}>
            {r ? ROLE_T[lang].names[r] : t.all}
          </button>
        ))}
      </div>
      <Err error={error} lang={lang} />
      <Table head={[t.name, t.contact, t.roles, t.status, t.created]}>
        {data?.items.map((u) => (
          <PersonRow key={u.id} p={u} onOpen={onOpen}>
            <td className={td}>
              {u.email}
              {u.phone && <div className="text-xs text-muted-foreground">{u.phone}</div>}
            </td>
            <td className={td}>
              <RoleChips roles={u.roles} lang={lang} />
            </td>
            <td className={cn(td, u.status !== "active" && "text-destructive")}>{ROLE_T[lang].status[u.status] ?? u.status}</td>
            <td className={td}>{dt(u.createdAt, lang, false)}</td>
          </PersonRow>
        ))}
      </Table>
      {data?.items.length === 0 && <p className="p-3 text-sm text-muted-foreground">{t.emptyUsers}</p>}
    </Box>
  );
}

function TutorsTab({ t, lang, onOpen }: { t: Tx; lang: Locale; onOpen: (id: string) => void }) {
  const [show, setShow] = useState<keyof Tx["tFilter"]>("all");
  const { data, error } = useLoad<{ items: (AdminUser & { tutor: AdminTutor; lessonsCompleted: number })[] }>("/admin/tutors");
  // The same rule as on the server (bookableTutor): what is missing before students see the teacher.
  const missing = (u: AdminUser & { tutor: AdminTutor }) =>
    [u.status !== "active" && t.why.account, !u.roles.includes("tutor") && t.why.role, u.tutor.status !== "approved" && t.why.approve, !u.tutor.subscriptionActive && t.why.sub].filter((x) => x !== false);
  const fits = (u: AdminUser & { tutor: AdminTutor }, k: keyof Tx["tFilter"]) => k === "all" || (k === "applicant" ? u.tutor.status === "applicant" : (missing(u).length === 0) === (k === "seen"));
  const items = data?.items.filter((u) => fits(u, show));
  return (
    <Box>
      <div className="mb-3 flex flex-wrap gap-1.5">
        {(Object.keys(t.tFilter) as (keyof Tx["tFilter"])[]).map((k) => (
          <button key={k} type="button" aria-pressed={show === k} onClick={() => setShow(k)} className={chip(show === k)}>
            {t.tFilter[k]} {data && <span className="tabular-nums opacity-70">{data.items.filter((u) => fits(u, k)).length}</span>}
          </button>
        ))}
      </div>
      <Err error={error} lang={lang} />
      <Table head={[t.name, t.seenBy, t.price, t.kaspi, t.sub, t.lessonsDone, t.contact]}>
        {items?.map((u) => {
          const no = missing(u);
          return (
            <PersonRow key={u.id} p={u} onOpen={onOpen}>
              <td className={td}>
                <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", no.length ? "bg-sun-soft" : "bg-mint-soft text-success")}>{no.length ? no.join(", ") : t.seen}</span>
              </td>
              <td className={cn(td, "whitespace-nowrap", u.tutor.lessonPriceKzt == null && "text-muted-foreground")}>{u.tutor.lessonPriceKzt == null ? t.noPrice : kzt(u.tutor.lessonPriceKzt)}</td>
              <td className={td}>
                {u.tutor.kaspiPhone ?? (u.tutor.kaspiPayUrl ? "" : "—")}
                {u.tutor.kaspiPayUrl && <div className="text-xs text-muted-foreground">Kaspi Pay</div>}
              </td>
              <td className={cn(td, !u.tutor.subscriptionActive && "text-destructive")}>{dt(u.tutor.subscriptionPaidUntil, lang, false)}</td>
              <td className={td}>{u.lessonsCompleted}</td>
              <td className={td}>{u.email ?? u.phone}</td>
            </PersonRow>
          );
        })}
      </Table>
      {items?.length === 0 && <p className="p-3 text-sm text-muted-foreground">{t.empty}</p>}
    </Box>
  );
}

const BOOKING_TONE: Record<string, string> = { booked: "bg-brand-soft text-brand", in_progress: "bg-brand text-white", completed: "bg-mint-soft text-success" };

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
            <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap", BOOKING_TONE[b.status] ?? "bg-sun-soft")}>{bookingWord(b.status, lang)}</span>
            {b.lateCancel && <div className="mt-0.5 text-xs text-muted-foreground">{WORDS[lang].late}</div>}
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
      <div className="mb-3 flex gap-1">
        {(["upcoming", "past"] as const).map((w) => (
          <button key={w} onClick={() => setWhen(w)} aria-pressed={when === w} className={chip(when === w)}>
            {t[w]}
          </button>
        ))}
      </div>
      <Err error={error} lang={lang} />
      {data && <LessonRows items={data.items} t={t} lang={lang} onOpen={onOpen} onChanged={reload} />}
      {data?.items.length === 0 && <p className="p-3 text-sm text-muted-foreground">{t.emptyLessons[when]}</p>}
      <div className="mt-5">
        <TestCallBox lang={lang} onCreated={reload} />
      </div>
    </Box>
  );
}

function PaymentsTab({ t, lang, onOpen }: { t: Tx; lang: Locale; onOpen: (id: string) => void }) {
  const { data, error } = useLoad<{ items: (AdminPayment & { tutor: Person })[] }>("/admin/subscription-payments");
  return (
    <div className="grid gap-4">
    <PlanOrders t={t} lang={lang} onOpen={onOpen} />
    <Box>
      <h3 className="mb-3 font-semibold">{t.tutorPayments}</h3>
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
    </div>
  );
}

/** Students who pressed «Я оплатил»: the admin looks for the code in Kaspi and opens the lessons. */
function PlanOrders({ t, lang, onOpen }: { t: Tx; lang: Locale; onOpen: (id: string) => void }) {
  const { data, error, reload } = useLoad<{ items: PlanOrder[] }>("/admin/plan-orders");
  const [msg, setMsg] = useState<string | null>(null);
  const claimed = data?.items.filter((o) => o.status === "claimed") ?? [];
  const picked = data?.items.filter((o) => o.status === "new") ?? [];
  const done = (text: string) => {
    setMsg(text);
    reload();
  };
  return (
    <Box>
      <h3 className="font-semibold">{t.toCheck}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{t.toCheckHint}</p>
      <Err error={error} lang={lang} />
      {msg && (
        <p role="status" className="mt-3 rounded-xl bg-mint-soft p-3 text-sm">
          {msg}
        </p>
      )}
      {data && claimed.length === 0 && <p className="mt-3 text-sm text-muted-foreground">{t.toCheckEmpty}</p>}
      <ul className="mt-3 grid gap-3">
        {claimed.map((o) => (
          <PlanOrderRow key={o.id} o={o} t={t} lang={lang} onOpen={onOpen} onDone={done} />
        ))}
      </ul>
      {picked.length > 0 && (
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer text-muted-foreground">
            {t.picked}: {picked.length}
          </summary>
          <ul className="mt-2 grid gap-3">
            {picked.map((o) => (
              <PlanOrderRow key={o.id} o={o} t={t} lang={lang} onOpen={onOpen} onDone={done} />
            ))}
          </ul>
        </details>
      )}
    </Box>
  );
}

function PlanOrderRow({ o, t, lang, onOpen, onDone }: { o: PlanOrder; t: Tx; lang: Locale; onOpen: (id: string) => void; onDone: (text: string) => void }) {
  const [amount, setAmount] = useState(String(o.amountKzt));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  async function act(what: "confirm" | "reject") {
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ warning?: string | null }>(`/admin/plan-orders/${o.id}/${what}`, { method: "POST", ...(what === "confirm" ? { body: { amountKzt: Number(amount) } } : {}) });
      onDone(what === "confirm" ? `${t.confirmed}${r.warning ? ` (${r.warning})` : ""}` : t.rejected);
    } catch (err) {
      setError(err);
      setBusy(false);
    }
  }
  return (
    <li className="rounded-2xl border p-3">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="text-sm">
          <p className="text-lg font-semibold tabular-nums">
            {o.code} · {kzt(o.amountKzt)}
          </p>
          <p>
            <PersonLink p={o.student} onOpen={onOpen} /> <span className="text-muted-foreground">{o.email}</span>
          </p>
          <p className="text-muted-foreground">
            {o.lessons} {t.lessonsShort} · {dt(o.claimedAt ?? o.createdAt, lang)}
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-2">
          <label className="text-xs">
            {t.cameIn}
            <input className="mt-1 block h-9 w-24 rounded-xl border px-2 text-sm" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} />
          </label>
          <button disabled={busy || !Number(amount)} onClick={() => void act("confirm")} className={cn(buttonVariants(), "h-9")}>
            {t.confirm}
          </button>
          {o.status === "claimed" && (
            <button disabled={busy} onClick={() => void act("reject")} className={cn(buttonVariants({ variant: "outline" }), "h-9")}>
              {t.notFoundPay}
            </button>
          )}
        </div>
      </div>
      <Err error={error} lang={lang} />
    </li>
  );
}

/** Records a payment (or free time): one form for teachers (months) and students (a set of lessons). */
function PaymentForm({ t, busy, priceKzt, sets, onRecord }: { t: Tx; busy: boolean; priceKzt: number; sets?: StudentPlan["sets"]; onRecord: (body: Record<string, unknown>, done: () => void) => void }) {
  const empty = { months: String(sets?.[0]?.lessons ?? 1), amount: "", method: "manual" as "manual" | "trial", note: "" };
  const [sub, setSub] = useState(empty);
  const months = Number(sub.months) || 1;
  const expected = sets ? (sets.find((s) => s.lessons === months)?.priceKzt ?? 0) : months * priceKzt;
  return (
    <form
      className="mt-4 grid gap-2 rounded-2xl bg-page p-3 sm:grid-cols-4"
      onSubmit={(e) => {
        e.preventDefault();
        const amountKzt = sub.method === "trial" ? 0 : Number(sub.amount || expected);
        onRecord({ [sets ? "lessons" : "months"]: months, amountKzt, method: sub.method, ...(sub.note.trim() ? { note: sub.note.trim() } : {}) }, () => setSub(empty));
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
        {sets ? t.set : t.months}
        {sets ? (
          <select className="mt-1 h-9 w-full rounded-xl border px-2 text-sm" value={sub.months} onChange={(e) => setSub({ ...sub, months: e.target.value })}>
            {sets.map((s) => (
              <option key={s.lessons} value={s.lessons}>
                {s.lessons} {t.lessonsShort}
              </option>
            ))}
          </select>
        ) : (
          <input className="mt-1 h-9 w-full rounded-xl border px-2 text-sm" inputMode="numeric" value={sub.months} onChange={(e) => setSub({ ...sub, months: e.target.value.replace(/\D/g, "") })} />
        )}
      </label>
      <label className="text-xs">
        {t.amount}
        <input
          className="mt-1 h-9 w-full rounded-xl border px-2 text-sm"
          inputMode="numeric"
          disabled={sub.method === "trial"}
          placeholder={String(expected)}
          value={sub.method === "trial" ? "0" : sub.amount}
          onChange={(e) => setSub({ ...sub, amount: e.target.value.replace(/\D/g, "") })}
        />
      </label>
      <button disabled={busy} className={cn(buttonVariants(), "h-9 self-end")}>
        {t.record}
      </button>
      <input className="h-9 rounded-xl border px-2 text-sm sm:col-span-4" placeholder={t.note} value={sub.note} onChange={(e) => setSub({ ...sub, note: e.target.value })} />
    </form>
  );
}

function PaymentList({ items, path, t, at, lang, onDone }: { items: (AdminPayment | PlanPayment)[]; path: string; t: Tx; at: React.ComponentProps<typeof RefundButton>["t"]; lang: Locale; onDone: (text: string) => void }) {
  if (!items.length) return null;
  return (
    <div className="mt-3">
      <p className="mb-1 text-sm font-medium">{t.payments}</p>
      <ul className="space-y-1 text-sm">
        {items.map((p) => (
          <li key={p.id}>
            {dt(p.createdAt, lang, false)} · {p.method === "trial" ? t.trial : p.method === "refund" ? `${at.refund}: ${kzt(p.amountKzt)}` : kzt(p.amountKzt)} · {"lessons" in p ? `${p.lessons} ${t.lessonsShort}` : p.months} · {dt(p.periodFrom, lang, false)} → {dt(p.periodTo, lang, false)}
            {p.note && <span className="text-muted-foreground"> · {p.note}</span>}
            {p.method === "manual" && p.amountKzt > 0 && <RefundButton set={"lessons" in p} path={path} paymentId={p.id} amountKzt={p.amountKzt} t={at} lang={lang} onDone={onDone} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function LogTab({ t, lang, onOpen }: { t: Tx; lang: Locale; onOpen: (id: string) => void }) {
  // Opening a card is logged too, but it hides the real changes in the list.
  const [views, setViews] = useState(false);
  const { data, error } = useLoad<{ items: Audit[] }>(`/admin/audit-log${views ? "" : "?changes=1"}`);
  return (
    <Box>
      <label className="mb-3 flex w-fit items-center gap-2 text-sm">
        <input type="checkbox" className="size-4 accent-brand" checked={views} onChange={(e) => setViews(e.target.checked)} />
        {t.showViews}
      </label>
      <Err error={error} lang={lang} />
      <Table head={[t.when, t.who, t.action, t.target, t.details]}>
        {data?.items.map((a) => (
          <tr key={a.id}>
            <td className={td}>{dt(a.createdAt, lang)}</td>
            <td className={td}>{a.admin ? <PersonLink p={a.admin} onOpen={onOpen} /> : t.server}</td>
            <td className={cn(td, "font-medium")}>{WORDS[lang].action[a.action] ?? a.action}</td>
            <td className={td}>
              <PersonLink p={a.target} onOpen={onOpen} />
            </td>
            <td className={td}>
              <AuditDetails details={a.details} t={AT[lang]} lang={lang} />
            </td>
          </tr>
        ))}
      </Table>
      {data?.items.length === 0 && <p className="p-3 text-sm text-muted-foreground">{t.empty}</p>}
    </Box>
  );
}

// ---------------------------------------------------------------- one person

function UserPanel({ id, t, lang, onClose }: { id: string; t: Tx; lang: Locale; onClose: () => void }) {
  const [d, setD] = useState<Detail | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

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

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={onClose}>
      <aside className="h-full w-full max-w-2xl overflow-y-auto bg-page p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-soft text-lg font-semibold text-brand">
              {u?.displayName.trim().charAt(0).toUpperCase() || "…"}
            </span>
            <div className="min-w-0">
              <h2 className="text-xl font-semibold">{u?.displayName ?? "…"}</h2>
              {u && <p className="truncate text-sm text-muted-foreground">{u.email ?? u.phone ?? ""}</p>}
              {u && (
                <div className="mt-1 flex flex-wrap items-center gap-1">
                  <RoleChips roles={u.roles} lang={lang} />
                  {u.status !== "active" && <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs font-medium text-destructive">{ROLE_T[lang].status[u.status] ?? u.status}</span>}
                </div>
              )}
            </div>
          </div>
          <button className={buttonVariants({ variant: "outline" })} onClick={onClose}>
            {t.close}
          </button>
        </div>
        <Err error={error} lang={lang} />
        {msg && <p className="mt-3 rounded-2xl bg-mint-soft p-3 text-sm text-success">{msg}</p>}
        {u && d && (
          <div className="mt-4 space-y-4">
            <RolesCard
              id={id}
              roles={u.roles}
              active={u.status === "active"}
              tutor={d.tutor}
              paidUntil={dt(d.tutor?.subscriptionPaidUntil ?? null, lang, false)}
              busy={busy}
              lang={lang}
              run={run}
            />
            <Box>
              <h3 className="mb-2 font-semibold">{t.account}</h3>
              <dl className="grid grid-cols-[10rem_1fr] gap-x-3 gap-y-1.5 text-sm">
                <dt className="text-muted-foreground">Email</dt>
                <dd>{u.email ?? "—"}</dd>
                <dt className="text-muted-foreground">{t.contact}</dt>
                <dd>{u.phone ?? "—"}</dd>
                <dt className="text-muted-foreground">{t.status}</dt>
                <dd className={cn(u.status !== "active" && "text-destructive")}>
                  {ROLE_T[lang].status[u.status] ?? u.status}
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
            </Box>

            {u.roles.includes("student") && <StudentTags id={id} lang={lang} />}
            {d.plan && (
              <Box>
                <h3 className="font-semibold">{t.studentPlan}</h3>
                <p className={cn("mt-1 text-sm", d.plan.status === "paused" && "text-destructive")}>
                  {t.planStatus[d.plan.status]} · {dt(d.plan.endsAt, lang)}
                </p>
                <p className="text-sm">{t.left.replace("{n}", String(d.plan.lessonsLeft)).replace("{p}", String(d.plan.clubPassesLeft))}</p>
                <PaymentForm t={t} busy={busy} priceKzt={0} sets={d.plan.sets} onRecord={(body, done) => run(`/admin/students/${id}/plan`, body, done)} />
                <PaymentList items={d.planPayments} path="/admin/student-payments" t={t} at={at} lang={lang} onDone={reload} />
              </Box>
            )}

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
                <PaymentForm t={t} busy={busy} priceKzt={14_673} onRecord={(body, done) => run(`/admin/tutors/${id}/subscription`, body, done)} />
                <PaymentList items={d.subscriptionPayments} path="/admin/subscription-payments" t={t} at={at} lang={lang} onDone={reload} />
              </Box>
            )}

            <Box>
              <h3 className="mb-2 font-semibold">{t.lessons}</h3>
              {d.lessons.length ? <LessonRows items={d.lessons} t={t} lang={lang} onOpen={() => undefined} onChanged={() => reload(t.saved)} /> : <p className="text-sm text-muted-foreground">{t.empty}</p>}
            </Box>
            <ConsentHistory id={id} t={at} lang={lang} />
            <ViewAsBlock id={id} t={at} lang={lang} />
            <Box>
              <h3 className="mb-3 font-semibold">{t.closeAccess}</h3>
              <div className="flex flex-wrap gap-2">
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
          </div>
        )}
      </aside>
    </div>
  );
}

// ---------------------------------------------------------------- Security & backups

type HealthResp = {
  health: { api: boolean; database: boolean; email: string; codesOnScreen: boolean; access: string; video: boolean; ai: boolean };
};

const SEC_T = {
  ru: {
    title: "Безопасность и бэкапы",
    live: "Состояние сейчас (вживую)",
    api: "Сервер (API)", db: "База данных", email: "Почта", codes: "Коды входа", access: "Доступ к сайту", video: "Видео (LiveKit)", ai: "ИИ Асель",
    ok: "ОК", warn: "Внимание",
    emailOn: "подключена (SMTP)", emailOff: "не подключена (коды на экране)",
    codesSafe: "только на тест-адреса", codesEmail: "по почте",
    accessOpen: "открыт для всех", accessPw: "по паролю", on: "включено", off: "выключено",
    soon: "Резервные копии и задачи по безопасности",
    soonNote: "Подробный обзор бэкапов и список задач ведётся отдельно (в приватных заметках владельца, не в коде). Живая телеметрия бэкапов в этой панели — следующий шаг: API пока не видит файлы резервных копий на сервере.",
  },
  kk: {
    title: "Қауіпсіздік және бэкап",
    live: "Қазіргі жағдай (тірі)",
    api: "Сервер (API)", db: "Дерекқор", email: "Пошта", codes: "Кіру кодтары", access: "Сайтқа қолжетімділік", video: "Бейне (LiveKit)", ai: "ИИ Әсел",
    ok: "ОК", warn: "Назар",
    emailOn: "қосулы (SMTP)", emailOff: "қосылмаған (кодтар экранда)",
    codesSafe: "тек тест-адрестерге", codesEmail: "пошта арқылы",
    accessOpen: "бәріне ашық", accessPw: "құпиясөзбен", on: "қосулы", off: "өшірулі",
    soon: "Резервтік көшірмелер және қауіпсіздік тапсырмалары",
    soonNote: "Бэкаптардың толық шолуы мен тапсырмалар тізімі бөлек жүргізіледі (иесінің жеке жазбаларында, кодта емес). Бұл панельдегі тірі бэкап телеметриясы — келесі қадам: API әзірге сервердегі бэкап файлдарын көрмейді.",
  },
};

type Tone = "ok" | "warn" | "off";
function Dot({ tone }: { tone: Tone }) {
  return <span className={cn("inline-block h-2.5 w-2.5 shrink-0 rounded-full", tone === "ok" ? "bg-emerald-500" : tone === "warn" ? "bg-amber-500" : "bg-muted-foreground/40")} />;
}
function SecRow({ tone, label, value }: { tone: Tone; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/40 px-3 py-2 text-sm">
      <span className="flex items-center gap-2">
        <Dot tone={tone} />
        {label}
      </span>
      <span className="text-muted-foreground">{value}</span>
    </div>
  );
}

function SecurityTab({ lang }: { lang: Locale }) {
  const s = SEC_T[lang === "kk" ? "kk" : "ru"];
  const { data } = useLoad<HealthResp>("/admin/status");
  const h = data?.health;
  const dash = "…";
  return (
    <div className="space-y-6">
      <Box>
        <h2 className="text-lg font-semibold">{s.title}</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">{s.live}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <SecRow tone={h?.api ? "ok" : "off"} label={s.api} value={h ? (h.api ? s.ok : s.warn) : dash} />
          <SecRow tone={h?.database ? "ok" : "off"} label={s.db} value={h ? (h.database ? s.ok : s.warn) : dash} />
          <SecRow tone={h ? (h.email === "smtp" ? "ok" : "warn") : "off"} label={s.email} value={h ? (h.email === "smtp" ? s.emailOn : s.emailOff) : dash} />
          <SecRow tone={h ? (h.codesOnScreen ? "warn" : "ok") : "off"} label={s.codes} value={h ? (h.codesOnScreen ? s.codesSafe : s.codesEmail) : dash} />
          <SecRow tone="ok" label={s.access} value={h ? (h.access === "open" ? s.accessOpen : s.accessPw) : dash} />
          <SecRow tone={h?.video ? "ok" : "off"} label={s.video} value={h ? (h.video ? s.on : s.off) : dash} />
          <SecRow tone={h?.ai ? "ok" : "off"} label={s.ai} value={h ? (h.ai ? s.on : s.off) : dash} />
        </div>
      </Box>

      <Box>
        <h2 className="text-lg font-semibold">{s.soon}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{s.soonNote}</p>
      </Box>
    </div>
  );
}
