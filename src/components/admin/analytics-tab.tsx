"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import { api, ApiError } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";
import { LiveScreen } from "./live-screen";

// ---------------------------------------------------------------- API shape (lso-api GET /v1/admin/analytics)

type Traffic = {
  visitors: number;
  newVisitors: number;
  returningVisitors: number;
  signedInVisitors: number;
  sessions: number;
  pageViews: number;
  clicks: number;
  avgSessionSec: number;
  medianSessionSec: number;
  totalHours: number;
  bounceRatePct: number;
  pagesPerSession: number;
};
type Step = { key: string; count: number; ofFirstPct: number; ofPreviousPct: number; lost: number };
type Breakdown = { key: string; sessions: number; avgSessionSec: number }[];
type Report = {
  period: { days: number; from: string; to: string };
  generatedAt: string;
  keepDays: number;
  traffic: Traffic & { live: number; previous: Traffic };
  daily: { day: string; visitors: number; sessions: number; pageViews: number; avgSessionSec: number; bounceRatePct: number; signups: number }[];
  pages: { path: string; views: number; visitors: number; avgTimeSec: number; medianTimeSec: number; avgScrollPct: number; readToEndPct: number; clicks: number; entries: number; exits: number; exitRatePct: number; bounceRatePct: number }[];
  transitions: { from: string; to: string; count: number }[];
  clicks: { path: string; label: string; target: string; count: number; visitors: number }[];
  sources: { source: string; campaign: string; sessions: number; visitors: number; signedIn: number; avgSessionSec: number; bounceRatePct: number }[];
  campaigns: { source: string; medium: string; campaign: string; visitors: number; signups: number; onboarded: number; booked: number; completed: number; paid: number; signupRatePct: number; paidRatePct: number }[];
  audience: { devices: Breakdown; browsers: Breakdown; os: Breakdown; langs: Breakdown; screens: Breakdown };
  heatmap: { weekday: number; hour: number; views: number }[];
  sessions: { id: string; startedAt: string; durationSec: number; pageViews: number; clicks: number; entry: string; exit: string; journey: string; source: string; device: string; browser: string; os: string; lang: string; user: { id: string; displayName: string } | null }[];
  people: { user: { id: string; displayName: string }; roles: string[]; sessions: number; pageViews: number; siteMinutes: number; learningMinutes: number; activities: number; lastSeenAt: string | null }[];
  funnel: Step[];
  tutorFunnel: Step[];
  retention: { week: string; signups: number; weeksPct: number[] }[];
  platform: {
    signups: number;
    activeLearners: number;
    learningMinutes: number;
    speakingMinutes: number;
    activities: number;
    lessonsBooked: number;
    lessonsCompleted: number;
    lessonsCancelled: number;
    noShows: number;
    games: number;
    quizzes: number;
    levelTests: number;
    avgRating: number;
    complaints: number;
    daily: { day: string; learners: number; minutes: number; activities: number }[];
  };
  expenses: {
    fixed: { id: string; name: string; category: string; amountKzt: number; period: "monthly" | "yearly" | "once"; startsOn: string; endsOn: string | null; note: string; active: boolean; inPeriodKzt: number; perMonthKzt: number }[];
    ai: { feature: string; provider: string; model: string; calls: number; errors: number; inputTokens: number; outputTokens: number; costKzt: number; avgLatencyMs: number; users: number }[];
    aiDaily: { day: string; costKzt: number; calls: number }[];
    byCategory: { category: string; kzt: number }[];
    totals: { fixedKzt: number; aiKzt: number; totalKzt: number; perMonthNowKzt: number; revenueKzt: number; netKzt: number; perLearnerKzt: number | null; perVisitorKzt: number | null; perSignupKzt: number | null };
  };
};
type Fixed = Report["expenses"]["fixed"][number];

// ---------------------------------------------------------------- texts

const TX = {
  ru: {
    periods: { 1: "Сегодня", 7: "7 дней", 30: "30 дней", 90: "90 дней", 365: "Год" } as Record<number, string>,
    refresh: "Обновить",
    csv: "CSV",
    loading: "Считаем…",
    live: "на сайте сейчас",
    updated: "Обновлено",
    vsPrev: "к прошлому периоду",
    empty: "Пока нет данных за этот период. Данные о посещениях собираются с момента включения аналитики.",
    keep: (d: number) => `Сырые события хранятся ${d} дней. IP-адреса и введённый текст не сохраняются; посетители с «Do Not Track» не считаются.`,
    sections: {
      live: "● Вживую",
      overview: "Обзор",
      pages: "Страницы",
      dropoff: "Где уходят",
      clicks: "Клики",
      sources: "Источники",
      audience: "Устройства",
      sessions: "Посещения",
      people: "Люди",
      funnel: "Воронка",
      retention: "Возвраты",
      platform: "Платформа",
      money: "Расходы",
    },
    k: {
      visitors: "Посетителей",
      newVisitors: "Новых",
      returningVisitors: "Вернулись",
      signedInVisitors: "Вошли в аккаунт",
      sessions: "Посещений",
      pageViews: "Просмотров страниц",
      clicks: "Кликов",
      avgSessionSec: "Среднее время визита",
      medianSessionSec: "Медиана времени визита",
      totalHours: "Всего часов на сайте",
      bounceRatePct: "Отказы (1 страница)",
      pagesPerSession: "Страниц за визит",
    },
    daily: "По дням",
    dailyHint: "Наведите на столбик, чтобы увидеть цифры дня.",
    signups: "регистраций",
    heat: "Когда заходят (просмотры, время Алматы)",
    weekdays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    page: "Страница",
    views: "Просмотры",
    people_: "Люди",
    avgTime: "Ср. время",
    median: "Медиана",
    scroll: "Прокрутка",
    readEnd: "Дочитали",
    entries: "Входы",
    exits: "Выходы",
    exitRate: "Ушли отсюда",
    bounce: "Отказы",
    dropTitle: "Страницы, на которых чаще всего уходят с сайта",
    dropHint: "«Ушли отсюда» — доля просмотров этой страницы, после которых человек закрыл сайт. Чем выше и чем больше просмотров — тем важнее починить.",
    flowTitle: "Куда идут дальше",
    from: "Откуда",
    to: "Куда",
    leftSite: "ушёл с сайта",
    count: "Раз",
    clicks: "Клики",
    button: "Кнопка / ссылка",
    target: "Ведёт на",
    source: "Источник",
    campaign: "Кампания",
    direct: "Прямой заход / закладка",
    devices: "Устройства",
    browsers: "Браузеры",
    os: "Системы",
    langs: "Язык сайта",
    screens: "Ширина экрана",
    started: "Начало",
    duration: "Длительность",
    pagesN: "Стр.",
    journey: "Путь",
    who: "Кто",
    guest: "гость",
    device: "Устройство",
    siteMin: "На сайте, мин",
    learnMin: "Учёба, мин",
    acts: "Заданий",
    lastSeen: "Был(а)",
    roles: "Роли",
    funnelStudents: "Ученики: от первого визита до оплаченного урока",
    funnelTutors: "Преподаватели: от заявки до первого урока",
    funnelHint: "Первые 4 шага — посетители сайта за период. Дальше — люди, зарегистрированные за период, и как далеко они дошли.",
    lost: "потеряли",
    ofFirst: "от начала",
    ofPrev: "от прошлого шага",
    steps: {
      visited: "Зашли на сайт",
      wentDeeper: "Открыли вторую страницу",
      lookedAtOffer: "Смотрели цены / преподавателей",
      openedSignup: "Открыли регистрацию",
      signedUp: "Зарегистрировались",
      onboarded: "Заполнили анкету",
      levelTest: "Прошли тест уровня",
      studied: "Начали заниматься",
      bookedLesson: "Записались на урок",
      completedLesson: "Провели урок",
      paidTutor: "Оплатили преподавателю",
      secondLesson: "Пришли на 2-й урок",
      applied: "Подали заявку",
      approved: "Одобрены",
      setHours: "Указали часы",
      paidSubscription: "Оплатили подписку",
      taughtLesson: "Провели урок",
    } as Record<string, string>,
    retTitle: "Возвращаются ли после регистрации (по неделям регистрации)",
    retHint: "Доля людей, которые снова заходили или занимались через 0, 1, 2, 3 и 4+ недели после регистрации.",
    week: "Неделя",
    signedUpN: "Зарег.",
    weekN: ["Нед. 0", "Нед. 1", "Нед. 2", "Нед. 3", "Нед. 4+"],
    p: {
      signups: "Регистраций",
      activeLearners: "Занимались",
      learningMinutes: "Минут учёбы",
      speakingMinutes: "Минут говорения",
      activities: "Заданий выполнено",
      lessonsBooked: "Записей на уроки",
      lessonsCompleted: "Уроков проведено",
      lessonsCancelled: "Отменено",
      noShows: "Неявок",
      games: "Игр сыграно",
      quizzes: "Квизов по урокам",
      levelTests: "Тестов уровня",
      avgRating: "Средняя оценка урока",
      complaints: "Жалоб",
    } as Record<string, string>,
    learnersDaily: "Учеников, занимавшихся в день",
    m: {
      totalKzt: "Расходы за период",
      revenueKzt: "Доход (подписки преподавателей)",
      netKzt: "Итог",
      perMonthNowKzt: "Расходы в месяц сейчас",
      fixedKzt: "Постоянные расходы",
      aiKzt: "ИИ (по факту вызовов)",
      perLearnerKzt: "На одного занимавшегося",
      perVisitorKzt: "На одного посетителя",
      perSignupKzt: "На одну регистрацию",
    } as Record<string, string>,
    byCat: "Куда уходят деньги",
    fixedTitle: "Постоянные расходы",
    fixedHint: "Сервер, домен, тарифы сервисов (ElevenLabs, почта, SMS), юрист, дизайн. Впишите всё, что платите, — итог и цена на ученика посчитаются сами.",
    aiTitle: "ИИ и голос: вызовы за период",
    aiHint: "Стоимость ИИ считается по токенам каждого вызова. Голос ElevenLabs: «вход» — это символы; цена тарифа — в постоянных расходах.",
    aiDaily: "ИИ по дням, ₸",
    feature: "Функция",
    model: "Модель",
    calls: "Вызовов",
    errors: "Ошибок",
    tokens: "Токены вход / выход",
    cost: "₸",
    latency: "Ср. ответ",
    users: "Людей",
    name: "Название",
    category: "Категория",
    amount: "Сумма, ₸",
    periodL: "Как платим",
    perMonth: "В месяц",
    inPeriod: "За период",
    since: "С",
    until: "По (пусто = сейчас)",
    note: "Заметка",
    add: "Добавить расход",
    save: "Сохранить",
    cancel: "Отмена",
    edit: "Изменить",
    remove: "Удалить",
    confirmRemove: "Удалить этот расход?",
    ended: "закончился",
    periodsP: { monthly: "в месяц", yearly: "в год", once: "один раз" } as Record<string, string>,
    cats: {
      server: "Сервер",
      domain: "Домен",
      ai: "ИИ (тариф)",
      voice: "Голос",
      email: "Почта",
      sms: "SMS",
      video: "Видео",
      design: "Дизайн",
      legal: "Юрист",
      marketing: "Реклама",
      other: "Другое",
      ai_usage: "ИИ (вызовы)",
    } as Record<string, string>,
    features: { lesson_plan: "План урока", chat: "Урок с Асель", game: "Игры", story: "Истории", club: "Разговорный клуб", voice: "Голос (ElevenLabs)" } as Record<string, string>,
  },
};
// The analytics texts are Russian only for now (the owner reads the admin in Russian); Kazakh can be added here.
const tx = (lang: Locale) => (lang === "kk" ? TX.ru : TX.ru);
type T = typeof TX.ru;

const nf = (n: number | null | undefined, d = 0) => (n === null || n === undefined ? "—" : n.toLocaleString("ru-RU", { maximumFractionDigits: d }));
const kzt = (n: number | null | undefined) => (n === null || n === undefined ? "—" : `${nf(Math.round(n))} ₸`);
function dur(sec: number) {
  if (!sec) return "0 с";
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return h ? `${h} ч ${m} мин` : m ? `${m} мин ${s} с` : `${s} с`;
}
const when = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Almaty" }) : "—";

function toCsv(rows: Record<string, unknown>[]) {
  if (!rows.length) return "";
  const cols = Object.keys(rows[0]!);
  const cell = (v: unknown) => {
    const s = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
    return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(","), ...rows.map((r) => cols.map((c) => cell(r[c])).join(","))].join("\n");
}
function download(name: string, rows: Record<string, unknown>[]) {
  const blob = new Blob(["﻿" + toCsv(rows)], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `uilearn-${name}-${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(a.href);
}

// ---------------------------------------------------------------- tab

type Section = keyof T["sections"];

export function AnalyticsTab({ lang }: { lang: Locale }) {
  const t = tx(lang);
  const [days, setDays] = useState(30);
  const [data, setData] = useState<Report | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [section, setSection] = useState<Section>("live");

  const load = useCallback(async () => {
    setBusy(true);
    setErr(null);
    try {
      setData(await api<Report>(`/admin/analytics?days=${days}`));
    } catch (e) {
      setErr(errorText(e instanceof ApiError ? e : new ApiError(0, "network"), lang));
    } finally {
      setBusy(false);
    }
  }, [days, lang]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load on open and when the period changes
    void load();
  }, [load]);

  return (
    <div className="space-y-5">
      <div className={cn("flex flex-wrap items-center gap-2", section === "live" && "hidden")}>
        <div className="flex flex-wrap gap-1 rounded-full border bg-white p-1">
          {[1, 7, 30, 90, 365].map((d) => (
            <button key={d} onClick={() => setDays(d)} className={cn("rounded-full px-3 py-1 text-sm", days === d ? "bg-brand text-white" : "text-muted-foreground hover:bg-muted")}>
              {t.periods[d]}
            </button>
          ))}
        </div>
        <button onClick={() => void load()} disabled={busy} className="rounded-full border bg-white px-3 py-1.5 text-sm hover:bg-muted disabled:opacity-50">
          {busy ? t.loading : t.refresh}
        </button>
        {data && (
          <span className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            <span className={cn("inline-block size-2 rounded-full", data.traffic.live ? "bg-mint" : "bg-muted-foreground/40")} />
            {nf(data.traffic.live)} {t.live} · {t.updated} {when(data.generatedAt)}
          </span>
        )}
      </div>

      <div className="flex gap-1 overflow-x-auto border-b pb-px">
        {(Object.keys(t.sections) as Section[]).map((k) => (
          <button
            key={k}
            onClick={() => setSection(k)}
            className={cn("-mb-px border-b-2 px-3 py-2 text-sm whitespace-nowrap", section === k ? "border-brand font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}
          >
            {t.sections[k]}
          </button>
        ))}
      </div>

      {section === "live" && <LiveScreen lang={lang} />}
      {section !== "live" && err && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      {section !== "live" && !data && !err && <p className="text-sm text-muted-foreground">{t.loading}</p>}
      {section !== "live" && data && (
        <div className={cn("space-y-5", busy && "opacity-60")}>
          {section === "overview" && <Overview t={t} d={data} />}
          {section === "pages" && <Pages t={t} d={data} />}
          {section === "dropoff" && <Dropoff t={t} d={data} />}
          {section === "clicks" && <Clicks t={t} d={data} />}
          {section === "sources" && <Sources t={t} d={data} />}
          {section === "audience" && <Audience t={t} d={data} />}
          {section === "sessions" && <Sessions t={t} d={data} />}
          {section === "people" && <People t={t} d={data} />}
          {section === "funnel" && <Funnels t={t} d={data} />}
          {section === "retention" && <Retention t={t} d={data} />}
          {section === "platform" && <Platform t={t} d={data} />}
          {section === "money" && <Money t={t} d={data} onChange={load} />}
          <p className="text-xs text-muted-foreground">{t.keep(data.keepDays)}</p>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- building blocks

function Card({ title, hint, action, children, className }: { title?: string; hint?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-2xl border bg-white p-4", className)}>
      {(title || action) && (
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            {title && <h3 className="font-semibold">{title}</h3>}
            {hint && <p className="mt-0.5 text-xs text-muted-foreground">{hint}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

function CsvButton({ name, rows, t }: { name: string; rows: Record<string, unknown>[]; t: T }) {
  return (
    <button onClick={() => download(name, rows)} disabled={!rows.length} className="shrink-0 rounded-full border px-3 py-1 text-xs text-muted-foreground hover:bg-muted disabled:opacity-40">
      {t.csv}
    </button>
  );
}

function Stat({ label, value, delta, invert }: { label: string; value: string; delta?: number | null; invert?: boolean }) {
  const good = delta !== null && delta !== undefined && (invert ? delta < 0 : delta > 0);
  return (
    <div className="rounded-2xl border bg-white p-4">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums">{value}</p>
      {delta !== null && delta !== undefined && (
        <p className={cn("mt-0.5 text-xs tabular-nums", delta === 0 ? "text-muted-foreground" : good ? "text-success" : "text-red-600")}>
          {delta > 0 ? "▲" : delta < 0 ? "▼" : "•"} {nf(Math.abs(delta))}%
        </p>
      )}
    </div>
  );
}

const change = (now: number, before: number) => (before > 0 ? Math.round(((now - before) / before) * 100) : null);

function Table({ head, children, align }: { head: string[]; children: React.ReactNode; align?: ("l" | "r")[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="text-xs text-muted-foreground">
          <tr className="border-b">
            {head.map((h, i) => (
              <th key={h + i} className={cn("px-2 py-2 font-medium whitespace-nowrap", align?.[i] === "r" && "text-right")}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_td]:px-2 [&_td]:py-1.5 [&_tr]:border-b [&_tr:last-child]:border-0">{children}</tbody>
      </table>
    </div>
  );
}
const R = "text-right tabular-nums";

/** Single-series bar chart over days, with a hover readout. */
function DayBars({ rows, value, label, format = nf }: { rows: { day: string }[]; value: (r: never) => number; label: (r: never) => string; format?: (n: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const vals = rows.map((r) => value(r as never));
  const max = Math.max(1, ...vals);
  const shown = hover ?? rows.length - 1;
  return (
    <div>
      <p className="mb-2 h-5 text-sm tabular-nums">
        {rows.length > 0 && (
          <>
            <span className="text-muted-foreground">{rows[shown]!.day.slice(5).split("-").reverse().join(".")} · </span>
            {label(rows[shown] as never)}
          </>
        )}
      </p>
      <div className="flex h-40 items-end gap-[2px]" onMouseLeave={() => setHover(null)}>
        {vals.map((v, i) => (
          <div key={rows[i]!.day} className="flex h-full flex-1 items-end" onMouseEnter={() => setHover(i)} title={`${rows[i]!.day}: ${format(v)}`}>
            <div className={cn("w-full rounded-t-[4px]", hover === i ? "bg-brand-dark" : "bg-brand")} style={{ height: v ? `${Math.max(2, (v / max) * 100)}%` : "1px", opacity: v ? 1 : 0.25 }} />
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-muted-foreground tabular-nums">
        <span>{rows[0]?.day.slice(5).split("-").reverse().join(".")}</span>
        <span>{rows.at(-1)?.day.slice(5).split("-").reverse().join(".")}</span>
      </div>
    </div>
  );
}

/** Horizontal bars for a breakdown (one hue; the value is written next to each bar). */
function HBars({ rows, empty = "—" }: { rows: { label: string; value: number; note?: string }[]; empty?: string }) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  const total = rows.reduce((a, r) => a + r.value, 0) || 1;
  return (
    <ul className="space-y-2">
      {rows.map((r) => (
        <li key={r.label} className="text-sm">
          <div className="flex justify-between gap-2">
            <span className="truncate">{r.label || empty}</span>
            <span className="shrink-0 text-muted-foreground tabular-nums">
              {nf(r.value)} · {nf((r.value / total) * 100)}%{r.note ? ` · ${r.note}` : ""}
            </span>
          </div>
          <div className="mt-1 h-2 rounded-full bg-muted">
            <div className="h-full rounded-full bg-brand" style={{ width: `${(r.value / max) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------- sections

function Overview({ t, d }: { t: T; d: Report }) {
  const tr = d.traffic;
  const p = tr.previous;
  const keys: (keyof Traffic)[] = ["visitors", "sessions", "pageViews", "avgSessionSec", "bounceRatePct", "pagesPerSession", "newVisitors", "returningVisitors", "signedInVisitors", "clicks", "medianSessionSec", "totalHours"];
  const fmt = (k: keyof Traffic, v: number) => (k.endsWith("Sec") ? dur(v) : k.endsWith("Pct") ? `${nf(v, 1)}%` : nf(v, 1));
  if (!tr.sessions && !d.daily.some((x) => x.signups)) return <p className="rounded-2xl border bg-white p-6 text-sm text-muted-foreground">{t.empty}</p>;
  const cells = new Map(d.heatmap.map((h) => [`${h.weekday}-${h.hour}`, h.views]));
  const hmax = Math.max(1, ...d.heatmap.map((h) => h.views));
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
        {keys.map((k) => (
          <Stat key={k} label={t.k[k]} value={fmt(k, tr[k])} delta={d.period.days < 365 ? change(tr[k], p[k]) : null} invert={k === "bounceRatePct"} />
        ))}
      </div>
      <p className="-mt-2 text-xs text-muted-foreground">▲▼ — {t.vsPrev}</p>
      <Card
        title={t.daily}
        hint={t.dailyHint}
        action={<CsvButton t={t} name="days" rows={d.daily} />}
      >
        <DayBars
          rows={d.daily}
          value={(r: Report["daily"][number]) => r.visitors}
          label={(r: Report["daily"][number]) => `${nf(r.visitors)} ${t.k.visitors.toLowerCase()} · ${nf(r.pageViews)} ${t.views.toLowerCase()} · ${dur(r.avgSessionSec)} · ${nf(r.signups)} ${t.signups}`}
        />
      </Card>
      <Card title={t.heat}>
        <div className="overflow-x-auto">
          <div className="grid min-w-[640px] grid-cols-[32px_repeat(24,1fr)] gap-[2px] text-[10px] text-muted-foreground">
            <span />
            {Array.from({ length: 24 }, (_, h) => (
              <span key={h} className="text-center tabular-nums">
                {h % 3 === 0 ? h : ""}
              </span>
            ))}
            {t.weekdays.map((wd, i) => (
              <Row key={wd} wd={wd}>
                {Array.from({ length: 24 }, (_, h) => {
                  const v = cells.get(`${i + 1}-${h}`) ?? 0;
                  return <span key={h} title={`${wd} ${h}:00 — ${v}`} className="h-5 rounded-[3px] bg-brand" style={{ opacity: v ? 0.15 + 0.85 * (v / hmax) : 0.05 }} />;
                })}
              </Row>
            ))}
          </div>
        </div>
      </Card>
    </>
  );
}
const Row = ({ wd, children }: { wd: string; children: React.ReactNode }) => (
  <>
    <span className="self-center">{wd}</span>
    {children}
  </>
);

function Pages({ t, d }: { t: T; d: Report }) {
  return (
    <Card title={t.sections.pages} action={<CsvButton t={t} name="pages" rows={d.pages} />}>
      <Table head={[t.page, t.views, t.people_, t.avgTime, t.median, t.scroll, t.readEnd, t.clicks, t.entries, t.exits, t.exitRate, t.bounce]} align={["l", "r", "r", "r", "r", "r", "r", "r", "r", "r", "r", "r"]}>
        {d.pages.map((p) => (
          <tr key={p.path}>
            <td className="max-w-[260px] truncate font-mono text-xs" title={p.path}>{p.path}</td>
            <td className={R}>{nf(p.views)}</td>
            <td className={R}>{nf(p.visitors)}</td>
            <td className={R}>{dur(p.avgTimeSec)}</td>
            <td className={R}>{dur(p.medianTimeSec)}</td>
            <td className={R}>{p.avgScrollPct}%</td>
            <td className={R}>{nf(p.readToEndPct)}%</td>
            <td className={R}>{nf(p.clicks)}</td>
            <td className={R}>{nf(p.entries)}</td>
            <td className={R}>{nf(p.exits)}</td>
            <td className={R}>{nf(p.exitRatePct)}%</td>
            <td className={R}>{nf(p.bounceRatePct)}%</td>
          </tr>
        ))}
      </Table>
    </Card>
  );
}

function Dropoff({ t, d }: { t: T; d: Report }) {
  const worst = useMemo(() => [...d.pages].filter((p) => p.exits > 0).sort((a, b) => b.exits - a.exits || b.exitRatePct - a.exitRatePct).slice(0, 25), [d.pages]);
  return (
    <>
      <Card title={t.dropTitle} hint={t.dropHint} action={<CsvButton t={t} name="exits" rows={worst} />}>
        <HBars rows={worst.map((p) => ({ label: p.path, value: p.exits, note: `${nf(p.exitRatePct)}% · ${dur(p.avgTimeSec)} · ↓${p.avgScrollPct}%` }))} />
      </Card>
      <Card title={t.flowTitle} action={<CsvButton t={t} name="flow" rows={d.transitions} />}>
        <Table head={[t.from, t.to, t.count]} align={["l", "l", "r"]}>
          {d.transitions.map((x, i) => (
            <tr key={i}>
              <td className="font-mono text-xs">{x.from}</td>
              <td className={cn("font-mono text-xs", !x.to && "text-red-600")}>{x.to || `✕ ${t.leftSite}`}</td>
              <td className={R}>{nf(x.count)}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}

function Clicks({ t, d }: { t: T; d: Report }) {
  return (
    <Card title={t.sections.clicks} action={<CsvButton t={t} name="clicks" rows={d.clicks} />}>
      <Table head={[t.button, t.page, t.target, t.count, t.people_]} align={["l", "l", "l", "r", "r"]}>
        {d.clicks.map((c, i) => (
          <tr key={i}>
            <td className="max-w-[260px] truncate">{c.label || "—"}</td>
            <td className="font-mono text-xs">{c.path}</td>
            <td className="max-w-[200px] truncate font-mono text-xs text-muted-foreground">{c.target || "—"}</td>
            <td className={R}>{nf(c.count)}</td>
            <td className={R}>{nf(c.visitors)}</td>
          </tr>
        ))}
      </Table>
    </Card>
  );
}

function Sources({ t, d }: { t: T; d: Report }) {
  return (
    <>
      <Card
        title="Что приносит каждый источник"
        hint="Посетители за период и люди, которые зарегистрировались за период и впервые пришли из этого источника: сколько заполнили анкету, записались, провели и оплатили урок. «?» — зарегистрировались в браузере, который сайт раньше не видел (например, с другого устройства)."
        action={<CsvButton t={t} name="campaigns" rows={d.campaigns} />}
      >
        <Table head={[t.source, "Метка (medium)", t.campaign, "Посетители", "Регистрации", "% регистр.", "Анкета", "Записались", "Провели урок", "Оплатили", "% оплатили"]} align={["l", "l", "l", "r", "r", "r", "r", "r", "r", "r", "r"]}>
          {d.campaigns.map((c, i) => (
            <tr key={i}>
              <td>{c.source === "?" ? "? не отследили" : c.source || t.direct}</td>
              <td className="text-xs text-muted-foreground">{c.medium || "—"}</td>
              <td className="text-xs">{c.campaign || "—"}</td>
              <td className={R}>{nf(c.visitors)}</td>
              <td className={cn(R, "font-semibold")}>{nf(c.signups)}</td>
              <td className={R}>{c.visitors ? `${nf(c.signupRatePct)}%` : "—"}</td>
              <td className={R}>{nf(c.onboarded)}</td>
              <td className={R}>{nf(c.booked)}</td>
              <td className={R}>{nf(c.completed)}</td>
              <td className={cn(R, "font-semibold")}>{nf(c.paid)}</td>
              <td className={R}>{c.signups ? `${nf(c.paidRatePct)}%` : "—"}</td>
            </tr>
          ))}
        </Table>
      </Card>
      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Визиты по источникам">
          <HBars empty={t.direct} rows={d.sources.map((s) => ({ label: s.source + (s.campaign ? ` · ${s.campaign}` : ""), value: s.sessions, note: dur(s.avgSessionSec) }))} />
        </Card>
        <LinkMaker />
      </div>
    </>
  );
}

/** Builds a link with utm tags for an ad or a post, so its visitors and sign-ups show up under its own name. */
function LinkMaker() {
  const [page, setPage] = useState("/ru");
  const [source, setSource] = useState("instagram");
  const [medium, setMedium] = useState("paid");
  const [campaign, setCampaign] = useState("");
  const [copied, setCopied] = useState(false);
  const clean = (v: string) => v.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9а-яёәғқңөұүһі_.-]/gi, "");
  const q = new URLSearchParams();
  if (source) q.set("utm_source", clean(source));
  if (medium) q.set("utm_medium", clean(medium));
  if (campaign) q.set("utm_campaign", clean(campaign));
  const url = `https://uilearn.kz${page.startsWith("/") ? page : `/${page}`}${q.size ? `?${q}` : ""}`;
  return (
    <Card title="Ссылка для рекламы или поста" hint="Поставьте эту ссылку в рекламу, сторис, пост или рассылку — её посетители и регистрации появятся в таблице выше под этим названием.">
      <div className="grid gap-2 sm:grid-cols-2">
        <Field label="Страница">
          <select className={inp} value={page} onChange={(e) => setPage(e.target.value)}>
            {[["/ru", "Главная (рус.)"], ["/kk", "Главная (каз.)"], ["/ru/pricing", "Цены (рус.)"], ["/kk/pricing", "Цены (каз.)"], ["/ru/tutors", "Преподаватели (рус.)"], ["/ru/teach", "Для преподавателей (рус.)"], ["/kk/teach", "Для преподавателей (каз.)"], ["/ru/business", "Для компаний (рус.)"]].map(([v, l]) => (
              <option key={v} value={v}>{l}</option>
            ))}
          </select>
        </Field>
        <Field label="Откуда (utm_source)">
          <input className={inp} list="utm-sources" value={source} onChange={(e) => setSource(e.target.value)} />
          <datalist id="utm-sources">
            {["instagram", "tiktok", "facebook", "telegram", "whatsapp", "youtube", "google", "yandex", "2gis", "email", "partner"].map((v) => (
              <option key={v} value={v} />
            ))}
          </datalist>
        </Field>
        <Field label="Тип (utm_medium)">
          <input className={inp} list="utm-mediums" value={medium} onChange={(e) => setMedium(e.target.value)} />
          <datalist id="utm-mediums">
            {["paid", "post", "stories", "bio", "influencer", "email", "referral", "qr"].map((v) => (
              <option key={v} value={v} />
            ))}
          </datalist>
        </Field>
        <Field label="Кампания (utm_campaign)">
          <input className={inp} placeholder="например, january-ielts" value={campaign} onChange={(e) => setCampaign(e.target.value)} />
        </Field>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <code className="flex-1 overflow-x-auto rounded-lg bg-muted px-2 py-1.5 text-xs whitespace-nowrap">{url}</code>
        <button
          onClick={() => {
            void navigator.clipboard.writeText(url).then(() => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1500);
            });
          }}
          className="shrink-0 rounded-full bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand/90"
        >
          {copied ? "Скопировано" : "Копировать"}
        </button>
      </div>
    </Card>
  );
}

function Audience({ t, d }: { t: T; d: Report }) {
  const devName: Record<string, string> = { mobile: "Телефон", tablet: "Планшет", desktop: "Компьютер" };
  const langName: Record<string, string> = { ru: "Русский", kk: "Қазақша" };
  const block = (title: string, rows: Breakdown, name: (k: string) => string = (k) => k) => (
    <Card title={title}>
      <HBars rows={rows.map((r) => ({ label: name(r.key), value: r.sessions, note: r.avgSessionSec ? dur(r.avgSessionSec) : undefined }))} />
    </Card>
  );
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {block(t.devices, d.audience.devices, (k) => devName[k] ?? k)}
      {block(t.langs, d.audience.langs, (k) => langName[k] ?? k)}
      {block(t.os, d.audience.os)}
      {block(t.browsers, d.audience.browsers)}
      {block(t.screens, d.audience.screens)}
    </div>
  );
}

function Sessions({ t, d }: { t: T; d: Report }) {
  return (
    <Card title={t.sections.sessions} action={<CsvButton t={t} name="visits" rows={d.sessions.map((s) => ({ ...s, user: s.user?.displayName ?? "" }))} />}>
      <Table head={[t.started, t.who, t.duration, t.pagesN, t.clicks, t.journey, t.source, t.device]} align={["l", "l", "r", "r", "r", "l", "l", "l"]}>
        {d.sessions.map((s) => (
          <tr key={s.id}>
            <td className="whitespace-nowrap tabular-nums">{when(s.startedAt)}</td>
            <td className="whitespace-nowrap">{s.user ? s.user.displayName : <span className="text-muted-foreground">{t.guest}</span>}</td>
            <td className={R}>{dur(s.durationSec)}</td>
            <td className={R}>{s.pageViews}</td>
            <td className={R}>{s.clicks}</td>
            <td className="max-w-[420px] font-mono text-[11px] leading-snug">{s.journey}</td>
            <td className="whitespace-nowrap text-xs">{s.source || "—"}</td>
            <td className="whitespace-nowrap text-xs text-muted-foreground">{[s.device, s.os, s.browser, s.lang].filter(Boolean).join(" · ")}</td>
          </tr>
        ))}
      </Table>
    </Card>
  );
}

function People({ t, d }: { t: T; d: Report }) {
  return (
    <Card title={t.sections.people} action={<CsvButton t={t} name="people" rows={d.people.map((p) => ({ ...p, user: p.user.displayName, roles: p.roles.join(" ") }))} />}>
      <Table head={[t.who, t.roles, t.k.sessions, t.views, t.siteMin, t.learnMin, t.acts, t.lastSeen]} align={["l", "l", "r", "r", "r", "r", "r", "l"]}>
        {d.people.map((p) => (
          <tr key={p.user.id}>
            <td>{p.user.displayName}</td>
            <td className="text-xs text-muted-foreground">{p.roles.join(", ")}</td>
            <td className={R}>{nf(p.sessions)}</td>
            <td className={R}>{nf(p.pageViews)}</td>
            <td className={R}>{nf(p.siteMinutes)}</td>
            <td className={R}>{nf(p.learningMinutes)}</td>
            <td className={R}>{nf(p.activities)}</td>
            <td className="whitespace-nowrap tabular-nums">{when(p.lastSeenAt)}</td>
          </tr>
        ))}
      </Table>
    </Card>
  );
}

function Funnel({ t, steps }: { t: T; steps: Step[] }) {
  // Steps after sign-up are counted from accounts, not visits, so a later step can be bigger: scale to the largest.
  const top = Math.max(1, ...steps.map((s) => s.count));
  const worst = steps.slice(1).reduce<Step | null>((w, s) => (s.lost > 0 && (!w || s.ofPreviousPct < w.ofPreviousPct) ? s : w), null);
  return (
    <ol className="space-y-2">
      {steps.map((s, i) => (
        <li key={s.key} className={cn("rounded-xl p-2", worst?.key === s.key && "bg-red-50")}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
            <span>
              <span className="mr-2 text-muted-foreground tabular-nums">{i + 1}.</span>
              {t.steps[s.key] ?? s.key}
            </span>
            <span className="text-muted-foreground tabular-nums">
              <b className="text-foreground">{nf(s.count)}</b> · {nf(s.ofFirstPct)}% {t.ofFirst}
              {i > 0 && (
                <>
                  {" "}
                  · {nf(s.ofPreviousPct)}% {t.ofPrev}
                  {s.lost > 0 && <span className="text-red-600"> · −{nf(s.lost)} {t.lost}</span>}
                </>
              )}
            </span>
          </div>
          <div className="mt-1 h-3 rounded-[4px] bg-muted">
            <div className="h-full rounded-[4px] bg-brand" style={{ width: `${(s.count / top) * 100}%` }} />
          </div>
        </li>
      ))}
    </ol>
  );
}

function Funnels({ t, d }: { t: T; d: Report }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[3fr_2fr]">
      <Card title={t.funnelStudents} hint={t.funnelHint} action={<CsvButton t={t} name="funnel" rows={d.funnel.map((s) => ({ step: t.steps[s.key], ...s }))} />}>
        <Funnel t={t} steps={d.funnel} />
      </Card>
      <Card title={t.funnelTutors}>
        <Funnel t={t} steps={d.tutorFunnel} />
      </Card>
    </div>
  );
}

function Retention({ t, d }: { t: T; d: Report }) {
  return (
    <Card title={t.retTitle} hint={t.retHint} action={<CsvButton t={t} name="retention" rows={d.retention.map((r) => ({ week: r.week, signups: r.signups, ...Object.fromEntries(r.weeksPct.map((v, i) => [t.weekN[i], v])) }))} />}>
      <Table head={[t.week, t.signedUpN, ...t.weekN]} align={["l", "r", "r", "r", "r", "r", "r"]}>
        {d.retention.map((r) => (
          <tr key={r.week}>
            <td className="tabular-nums">{r.week.split("-").reverse().join(".")}</td>
            <td className={R}>{r.signups}</td>
            {r.weeksPct.map((v, i) => (
              <td key={i} className="p-0.5 text-right tabular-nums">
                <span className="block rounded-[4px] px-2 py-1" style={{ background: `color-mix(in oklab, var(--brand) ${Math.round(v * 0.9)}%, transparent)`, color: v > 55 ? "white" : undefined }}>
                  {nf(v)}%
                </span>
              </td>
            ))}
          </tr>
        ))}
      </Table>
    </Card>
  );
}

function Platform({ t, d }: { t: T; d: Report }) {
  const p = d.platform;
  const keys = Object.keys(t.p) as (keyof typeof p)[];
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-7">
        {keys.map((k) => (
          <Stat key={k} label={t.p[k]!} value={nf(p[k] as number, 2)} />
        ))}
      </div>
      <Card title={t.learnersDaily} action={<CsvButton t={t} name="learning" rows={p.daily} />}>
        {p.daily.length ? (
          <DayBars rows={p.daily} value={(r: Report["platform"]["daily"][number]) => r.learners} label={(r: Report["platform"]["daily"][number]) => `${nf(r.learners)} · ${nf(r.minutes)} мин · ${nf(r.activities)} ${t.acts.toLowerCase()}`} />
        ) : (
          <p className="text-sm text-muted-foreground">—</p>
        )}
      </Card>
    </>
  );
}

// ---------------------------------------------------------------- money

const CATS = ["server", "domain", "ai", "voice", "email", "sms", "video", "design", "legal", "marketing", "other"];
type Draft = { name: string; category: string; amountKzt: string; period: "monthly" | "yearly" | "once"; startsOn: string; endsOn: string; note: string };
const blank = (): Draft => ({ name: "", category: "other", amountKzt: "", period: "monthly", startsOn: new Date().toISOString().slice(0, 10), endsOn: "", note: "" });

function Money({ t, d, onChange }: { t: T; d: Report; onChange: () => Promise<void> }) {
  const m = d.expenses;
  const [edit, setEdit] = useState<{ id: string | null; draft: Draft } | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const totalKeys = ["totalKzt", "revenueKzt", "netKzt", "perMonthNowKzt", "fixedKzt", "aiKzt", "perLearnerKzt", "perVisitorKzt", "perSignupKzt"] as const;

  async function save() {
    if (!edit) return;
    setErr(null);
    const body = {
      name: edit.draft.name,
      category: edit.draft.category,
      amountKzt: Number(edit.draft.amountKzt.replace(/\s/g, "")),
      period: edit.draft.period,
      startsOn: edit.draft.startsOn,
      endsOn: edit.draft.endsOn || null,
      note: edit.draft.note || undefined,
    };
    try {
      await api(edit.id ? `/admin/expenses/${edit.id}` : "/admin/expenses", { body });
      setEdit(null);
      await onChange();
    } catch (e) {
      setErr(errorText(e instanceof ApiError ? e : new ApiError(0, "network"), "ru"));
    }
  }
  async function remove(f: Fixed) {
    if (!window.confirm(`${t.confirmRemove}\n${f.name}`)) return;
    try {
      await api(`/admin/expenses/${f.id}`, { method: "DELETE" });
      await onChange();
    } catch (e) {
      setErr(errorText(e instanceof ApiError ? e : new ApiError(0, "network"), "ru"));
    }
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {totalKeys.map((k) => (
          <div key={k} className={cn("rounded-2xl border bg-white p-4", k === "netKzt" && (m.totals.netKzt < 0 ? "border-red-200 bg-red-50" : "border-mint/40 bg-mint/10"))}>
            <p className="text-xs text-muted-foreground">{t.m[k]}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums">{kzt(m.totals[k])}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title={t.byCat}>
          <HBars rows={m.byCategory.map((c) => ({ label: t.cats[c.category] ?? c.category, value: Math.round(c.kzt) }))} />
        </Card>
        <Card title={t.aiDaily} action={<CsvButton t={t} name="ai-days" rows={m.aiDaily} />}>
          {m.aiDaily.length ? (
            <DayBars rows={m.aiDaily} value={(r: Report["expenses"]["aiDaily"][number]) => r.costKzt} label={(r: Report["expenses"]["aiDaily"][number]) => `${kzt(r.costKzt)} · ${nf(r.calls)} ${t.calls.toLowerCase()}`} />
          ) : (
            <p className="text-sm text-muted-foreground">—</p>
          )}
        </Card>
      </div>

      <Card
        title={t.fixedTitle}
        hint={t.fixedHint}
        action={
          <div className="flex gap-2">
            <CsvButton t={t} name="expenses" rows={m.fixed} />
            <button onClick={() => setEdit({ id: null, draft: blank() })} className="rounded-full bg-brand px-3 py-1 text-xs font-medium text-white hover:bg-brand/90">
              + {t.add}
            </button>
          </div>
        }
      >
        {edit && (
          <div className="mb-4 grid gap-2 rounded-xl bg-muted/50 p-3 sm:grid-cols-2 lg:grid-cols-4">
            <Field label={t.name}>
              <input className={inp} value={edit.draft.name} onChange={(e) => setEdit({ ...edit, draft: { ...edit.draft, name: e.target.value } })} />
            </Field>
            <Field label={t.category}>
              <select className={inp} value={edit.draft.category} onChange={(e) => setEdit({ ...edit, draft: { ...edit.draft, category: e.target.value } })}>
                {CATS.map((c) => (
                  <option key={c} value={c}>{t.cats[c]}</option>
                ))}
              </select>
            </Field>
            <Field label={t.amount}>
              <input className={inp} inputMode="numeric" value={edit.draft.amountKzt} onChange={(e) => setEdit({ ...edit, draft: { ...edit.draft, amountKzt: e.target.value } })} />
            </Field>
            <Field label={t.periodL}>
              <select className={inp} value={edit.draft.period} onChange={(e) => setEdit({ ...edit, draft: { ...edit.draft, period: e.target.value as Draft["period"] } })}>
                {(["monthly", "yearly", "once"] as const).map((p) => (
                  <option key={p} value={p}>{t.periodsP[p]}</option>
                ))}
              </select>
            </Field>
            <Field label={t.since}>
              <input type="date" className={inp} value={edit.draft.startsOn} onChange={(e) => setEdit({ ...edit, draft: { ...edit.draft, startsOn: e.target.value } })} />
            </Field>
            <Field label={t.until}>
              <input type="date" className={inp} value={edit.draft.endsOn} onChange={(e) => setEdit({ ...edit, draft: { ...edit.draft, endsOn: e.target.value } })} />
            </Field>
            <Field label={t.note} className="sm:col-span-2">
              <input className={inp} value={edit.draft.note} onChange={(e) => setEdit({ ...edit, draft: { ...edit.draft, note: e.target.value } })} />
            </Field>
            <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-4">
              <button onClick={() => void save()} className="rounded-full bg-brand px-4 py-1.5 text-sm font-medium text-white hover:bg-brand/90">{t.save}</button>
              <button onClick={() => setEdit(null)} className="rounded-full border px-4 py-1.5 text-sm hover:bg-white">{t.cancel}</button>
              {err && <span className="text-sm text-red-600">{err}</span>}
            </div>
          </div>
        )}
        <Table head={[t.name, t.category, t.amount, t.periodL, t.perMonth, t.inPeriod, t.since, ""]} align={["l", "l", "r", "l", "r", "r", "l", "r"]}>
          {m.fixed.map((f) => (
            <tr key={f.id} className={cn(!f.active && "text-muted-foreground")}>
              <td>
                {f.name}
                {f.note && <span className="block text-xs text-muted-foreground">{f.note}</span>}
              </td>
              <td>{t.cats[f.category] ?? f.category}</td>
              <td className={R}>{kzt(f.amountKzt)}</td>
              <td>{t.periodsP[f.period]}</td>
              <td className={R}>{f.perMonthKzt ? kzt(f.perMonthKzt) : "—"}</td>
              <td className={R}>{kzt(f.inPeriodKzt)}</td>
              <td className="whitespace-nowrap tabular-nums">
                {f.startsOn.split("-").reverse().join(".")}
                {f.endsOn && ` – ${f.endsOn.split("-").reverse().join(".")}`}
                {!f.active && ` (${t.ended})`}
              </td>
              <td className="whitespace-nowrap text-right">
                <button
                  className="mr-2 text-xs text-brand hover:underline"
                  onClick={() => setEdit({ id: f.id, draft: { name: f.name, category: f.category, amountKzt: String(f.amountKzt), period: f.period, startsOn: f.startsOn, endsOn: f.endsOn ?? "", note: f.note } })}
                >
                  {t.edit}
                </button>
                <button className="text-xs text-red-600 hover:underline" onClick={() => void remove(f)}>{t.remove}</button>
              </td>
            </tr>
          ))}
        </Table>
        {!edit && err && <p className="mt-2 text-sm text-red-600">{err}</p>}
      </Card>

      <Card title={t.aiTitle} hint={t.aiHint} action={<CsvButton t={t} name="ai" rows={m.ai} />}>
        <Table head={[t.feature, t.model, t.calls, t.errors, t.tokens, t.users, t.latency, t.cost]} align={["l", "l", "r", "r", "r", "r", "r", "r"]}>
          {m.ai.map((a, i) => (
            <tr key={i}>
              <td>{t.features[a.feature] ?? a.feature}</td>
              <td className="text-xs text-muted-foreground">{a.provider} · {a.model}</td>
              <td className={R}>{nf(a.calls)}</td>
              <td className={cn(R, a.errors && "text-red-600")}>{nf(a.errors)}</td>
              <td className={R}>{nf(a.inputTokens)} / {nf(a.outputTokens)}</td>
              <td className={R}>{nf(a.users)}</td>
              <td className={R}>{nf(a.avgLatencyMs)} мс</td>
              <td className={R}>{kzt(a.costKzt)}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}

const inp = "w-full rounded-lg border bg-white px-2 py-1.5 text-sm";
function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={cn("block text-xs text-muted-foreground", className)}>
      {label}
      <span className="mt-1 block text-foreground">{children}</span>
    </label>
  );
}
