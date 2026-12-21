"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarOffIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CopyIcon,
  FileTextIcon,
  Loader2Icon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
  VideoIcon,
  XIcon,
} from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type AvailabilityRule, type Booking, type TutorSchedule } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { addDays, kzDate, kzDay, kzMidnight, kzTime } from "@/lib/kz-time";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useNow } from "@/components/live/helpers";

const T = {
  ru: {
    title: "Моё расписание",
    subtitle: "Календарь ваших уроков и рабочих часов. Ученики видят только свободное время внутри зелёных часов. Время — Алматы (UTC+5).",
    week: "Неделя",
    month: "Месяц",
    today: "Сегодня",
    prev: "Назад",
    next: "Вперёд",
    legendFree: "Рабочие часы",
    legendLesson: "Урок",
    legendOff: "Выходной",
    closeDay: "Закрыть день",
    openDay: "Открыть день",
    closed: "выходной",
    openConfirm: "Открыть снова все дни с {from} по {to}?",
    more: "ещё {n}",
    noHours: "нет часов",
    editHours: "Изменить рабочие часы",
    hideHours: "Скрыть",
    hours: "Рабочие часы по дням недели",
    hoursHint: "Урок длится 50 минут; окно должно быть не короче урока. Уже записанные уроки останутся, даже если поменять часы.",
    days: ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"],
    short: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
    off: "Выходной",
    add: "Добавить время",
    copy: "Как в понедельник — на все будни",
    saveWeek: "Сохранить часы",
    saved: "Сохранено",
    unsaved: "Есть несохранённые изменения",
    errShort: "{day}: окно короче 50 минут.",
    errOrder: "{day}: конец раньше начала.",
    errOverlap: "{day}: окна пересекаются.",
    away: "Отпуск",
    awayHint: "Несколько дней подряд. Один день проще закрыть прямо в календаре.",
    from: "С",
    to: "по (включительно)",
    addAway: "Закрыть дни",
    noAway: "Закрытых дней нет.",
    tutorsOnly: "Расписание есть только у преподавателей.",
    student: "Ученик",
    plan: "План урока",
    noPlan: "план не выбран",
    enter: "Войти в видеозвонок",
    opensAt: "Комната откроется в {time} (за 10 минут до начала).",
    studentLink: "Ссылка ученика на звонок",
    copyLink: "Скопировать",
    copied: "Скопировано",
    toLessons: "Открыть в «Мои уроки»",
    statuses: {
      booked: "Запланирован",
      in_progress: "Идёт сейчас",
      completed: "Проведён",
      no_show_student: "Ученик не пришёл",
      no_show_tutor: "Вы не пришли",
      missed: "Не состоялся",
      disputed: "Спор",
    } as Record<string, string>,
  },
  kk: {
    title: "Менің кестем",
    subtitle: "Сабақтарыңыз бен жұмыс сағаттарыңыздың күнтізбесі. Оқушылар тек жасыл сағаттар ішіндегі бос уақытты көреді. Уақыт — Алматы (UTC+5).",
    week: "Апта",
    month: "Ай",
    today: "Бүгін",
    prev: "Артқа",
    next: "Алға",
    legendFree: "Жұмыс сағаттары",
    legendLesson: "Сабақ",
    legendOff: "Демалыс",
    closeDay: "Күнді жабу",
    openDay: "Күнді ашу",
    closed: "демалыс",
    openConfirm: "{from} – {to} аралығындағы барлық күнді қайта ашу керек пе?",
    more: "тағы {n}",
    noHours: "сағат жоқ",
    editHours: "Жұмыс сағаттарын өзгерту",
    hideHours: "Жасыру",
    hours: "Апта күндері бойынша жұмыс сағаттары",
    hoursHint: "Сабақ 50 минут; терезе сабақтан қысқа болмауы керек. Жазылған сабақтар сағаттарды өзгертсеңіз де қалады.",
    days: ["Дүйсенбі", "Сейсенбі", "Сәрсенбі", "Бейсенбі", "Жұма", "Сенбі", "Жексенбі"],
    short: ["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"],
    off: "Демалыс",
    add: "Уақыт қосу",
    copy: "Дүйсенбідегідей — барлық жұмыс күндеріне",
    saveWeek: "Сағаттарды сақтау",
    saved: "Сақталды",
    unsaved: "Сақталмаған өзгерістер бар",
    errShort: "{day}: терезе 50 минуттан қысқа.",
    errOrder: "{day}: аяғы басынан ерте.",
    errOverlap: "{day}: терезелер қиылысады.",
    away: "Демалыс",
    awayHint: "Қатарынан бірнеше күн. Бір күнді күнтізбенің өзінде жапқан оңай.",
    from: "Бастап",
    to: "дейін (қоса)",
    addAway: "Күндерді жабу",
    noAway: "Жабық күндер жоқ.",
    tutorsOnly: "Кесте тек мұғалімдерде бар.",
    student: "Оқушы",
    plan: "Сабақ жоспары",
    noPlan: "жоспар таңдалмаған",
    enter: "Бейнеқоңырауға кіру",
    opensAt: "Бөлме {time}-да ашылады (басталуға 10 минут қалғанда).",
    studentLink: "Оқушының қоңырау сілтемесі",
    copyLink: "Көшіру",
    copied: "Көшірілді",
    toLessons: "«Менің сабақтарымда» ашу",
    statuses: {
      booked: "Жоспарланған",
      in_progress: "Қазір жүріп жатыр",
      completed: "Өтті",
      no_show_student: "Оқушы келмеді",
      no_show_tutor: "Сіз келмедіңіз",
      missed: "Өтпеді",
      disputed: "Дау",
    } as Record<string, string>,
  },
};
type Tx = (typeof T)["ru"];
type Off = TutorSchedule["timeOff"][number];

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
const toMin = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
const hh = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
/** 00:00 … 24:00 every 15 minutes. */
const TIMES = Array.from({ length: 97 }, (_, i) => hh(i * 15));
const field = "min-w-0 rounded-xl border border-input bg-background px-2 py-1.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40";
/** Pixels per hour in the week grid. */
const PX = 44;
const DAY_MS = 86_400_000;
const isActive = (b: Booking) => b.status === "booked" || b.status === "in_progress";

/** 1 = Monday … 7 = Sunday of a "YYYY-MM-DD". */
const weekdayOf = (date: string) => ((new Date(`${date}T00:00:00Z`).getUTCDay() + 6) % 7) + 1;
const mondayOf = (date: string) => addDays(date, 1 - weekdayOf(date));
/** Minutes since Kazakhstan midnight of a moment. */
const kzMinutes = (iso: string | number) => {
  const d = new Date(new Date(iso).getTime() + 5 * 3_600_000);
  return d.getUTCHours() * 60 + d.getUTCMinutes();
};
const sortRules = (r: AvailabilityRule[]) => [...r].sort((a, b) => a.weekday - b.weekday || toMin(a.start) - toMin(b.start));

/** Tutor: calendar of lessons and working hours, one-click days off, the week template and vacations. */
export function MySchedule({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [schedule, setSchedule] = useState<TutorSchedule | null>(null);
  const [lessons, setLessons] = useState<Booking[]>([]);
  const [loadError, setLoadError] = useState<unknown>(null);
  const [view, setView] = useState<"week" | "month">("week");
  // Week view: that week's Monday; month view: the 1st. Read on the client after load (not during prerender).
  const [anchor, setAnchor] = useState("");
  const [today, setToday] = useState("");
  const [open, setOpen] = useState<Booking | null>(null);
  const [editHours, setEditHours] = useState(false);
  const [dayError, setDayError] = useState<string | null>(null);
  const now = useNow(60_000);

  useEffect(() => {
    let off = false;
    Promise.all([
      api<TutorSchedule>("/me/schedule"),
      api<{ items: Booking[] }>("/bookings?when=upcoming"),
      api<{ items: Booking[] }>("/bookings?when=past").catch(() => ({ items: [] as Booking[] })),
    ])
      .then(([s, u, p]) => {
        if (off) return;
        const d = kzDate(Date.now());
        setToday(d);
        setAnchor(mondayOf(d));
        setSchedule(s);
        setLessons([...u.items, ...p.items].filter((b) => b.myRole === "tutor" && !b.status.startsWith("cancelled")));
        if (s.rules.length === 0) setEditHours(true);
      })
      .catch((err) => !off && setLoadError(err));
    return () => {
      off = true;
    };
  }, []);

  /** The time-off range covering this day, if any. */
  const offOn = useMemo(() => {
    const list = schedule?.timeOff ?? [];
    return (date: string): Off | null => {
      const a = Date.parse(kzMidnight(date));
      return list.find((o) => Date.parse(o.startsAt) < a + DAY_MS && Date.parse(o.endsAt) > a) ?? null;
    };
  }, [schedule]);

  if (loadError) {
    const forbidden = loadError instanceof ApiError && loadError.code === "forbidden";
    return <p className="mx-auto mt-6 max-w-5xl rounded-2xl bg-muted p-4 text-sm">{forbidden ? t.tutorsOnly : errorText(loadError, lang)}</p>;
  }
  if (!schedule || !anchor) {
    return (
      <div role="status" className="grid place-items-center py-24 text-muted-foreground">
        <Loader2Icon className="size-6 animate-spin" />
      </div>
    );
  }

  async function toggleDay(date: string) {
    setDayError(null);
    const o = offOn(date);
    try {
      if (o) {
        const from = kzDay(o.startsAt, lang, { day: "numeric", month: "long" });
        const to = kzDay(new Date(Date.parse(o.endsAt) - 1), lang, { day: "numeric", month: "long" });
        // A vacation is one range: opening one of its days opens all of them, so ask first.
        if (from !== to && !confirm(fill(t.openConfirm, { from, to }))) return;
        setSchedule(await api<TutorSchedule>(`/me/schedule/time-off/${o.id}`, { method: "DELETE" }));
      } else {
        setSchedule(await api<TutorSchedule>("/me/schedule/time-off", { body: { startsAt: kzMidnight(date), endsAt: kzMidnight(addDays(date, 1)) } }));
      }
    } catch (err) {
      setDayError(errorText(err, lang));
    }
  }

  const step = (by: -1 | 1) => {
    if (view === "week") return setAnchor(addDays(anchor, by * 7));
    const [y, m] = anchor.split("-").map(Number) as [number, number];
    setAnchor(new Date(Date.UTC(y, m - 1 + by, 1)).toISOString().slice(0, 10));
  };
  const switchView = (v: "week" | "month") => {
    if (v === view) return;
    // Month → week: the first week of that month, or this week when it is the current month.
    setAnchor(v === "month" ? `${addDays(anchor, 3).slice(0, 7)}-01` : mondayOf(anchor.slice(0, 7) === today.slice(0, 7) ? today : anchor));
    setView(v);
  };
  const rangeLabel =
    view === "week"
      ? `${kzDay(kzMidnight(anchor), lang, { day: "numeric", month: "long" })} – ${kzDay(kzMidnight(addDays(anchor, 6)), lang, { day: "numeric", month: "long" })}`
      : monthTitle(anchor, lang);

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
      <p className="mt-1 max-w-2xl text-muted-foreground">{t.subtitle}</p>

      <section className="mt-6 rounded-3xl bg-background p-3 shadow-soft sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center">
            <button aria-label={t.prev} onClick={() => step(-1)} className="grid size-9 place-items-center rounded-full hover:bg-muted">
              <ChevronLeftIcon className="size-5" />
            </button>
            <button aria-label={t.next} onClick={() => step(1)} className="grid size-9 place-items-center rounded-full hover:bg-muted">
              <ChevronRightIcon className="size-5" />
            </button>
          </div>
          <h2 className="mr-auto text-lg font-semibold first-letter:uppercase">{rangeLabel}</h2>
          <button className={cn(buttonVariants({ variant: "outline" }), "h-9")} onClick={() => setAnchor(view === "week" ? mondayOf(today) : `${today.slice(0, 7)}-01`)}>
            {t.today}
          </button>
          <div role="tablist" className="inline-flex rounded-full bg-muted p-1">
            {(["week", "month"] as const).map((v) => (
              <button
                key={v}
                role="tab"
                aria-selected={view === v}
                onClick={() => switchView(v)}
                className={cn("rounded-full px-3 py-1 text-sm font-medium transition", view === v ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground")}
              >
                {t[v]}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded bg-mint-soft ring-1 ring-success/30" /> {t.legendFree}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded bg-brand" /> {t.legendLesson}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded bg-stripes ring-1 ring-border" /> {t.legendOff}
          </span>
        </div>
        {dayError && <p className="mt-2 text-sm text-destructive">{dayError}</p>}

        {view === "week" ? (
          <WeekGrid monday={anchor} today={today} now={now} rules={schedule.rules} lessons={lessons} offOn={offOn} lang={lang} t={t} onOpen={setOpen} onToggleDay={toggleDay} />
        ) : (
          <MonthGrid
            anchor={anchor}
            today={today}
            rules={schedule.rules}
            lessons={lessons}
            offOn={offOn}
            lang={lang}
            t={t}
            onPick={(date) => {
              setView("week");
              setAnchor(mondayOf(date));
            }}
          />
        )}
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_20rem] lg:items-start">
        <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">{t.hours}</h2>
            <button className={cn(buttonVariants({ variant: editHours ? "ghost" : "outline" }), "h-9")} onClick={() => setEditHours((e) => !e)} aria-expanded={editHours}>
              {editHours ? (
                t.hideHours
              ) : (
                <>
                  <PencilIcon className="size-4" />
                  {t.editHours}
                </>
              )}
            </button>
          </div>
          {editHours ? (
            <HoursEditor schedule={schedule} t={t} lang={lang} onSaved={setSchedule} />
          ) : (
            <ul className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
              {t.days.map((name, d) => {
                const mine = sortRules(schedule.rules).filter((r) => r.weekday === d + 1);
                return (
                  <li key={name} className="flex gap-2">
                    <span className="w-28 shrink-0 text-muted-foreground">{name}</span>
                    <span className={cn(!mine.length && "text-muted-foreground")}>{mine.length ? mine.map((r) => `${r.start}–${r.end}`).join(", ") : t.off}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        <TimeOff schedule={schedule} today={today} t={t} lang={lang} onChange={setSchedule} />
      </div>

      {open && <LessonDialog key={open.id} b={open} lang={lang} t={t} now={now} onClose={() => setOpen(null)} />}
    </div>
  );
}

function monthTitle(date: string, lang: Locale) {
  const d = new Date(`${date}T12:00:00Z`);
  if (lang === "kk") {
    const m = ["Қаңтар", "Ақпан", "Наурыз", "Сәуір", "Мамыр", "Маусым", "Шілде", "Тамыз", "Қыркүйек", "Қазан", "Қараша", "Желтоқсан"];
    return `${m[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  }
  return d.toLocaleDateString("ru-RU", { month: "long", year: "numeric", timeZone: "UTC" }).replace(" г.", "");
}

/** Seven columns, one hour per row: green working hours, lesson blocks, closed days, a red "now" line. */
function WeekGrid({
  monday,
  today,
  now,
  rules,
  lessons,
  offOn,
  lang,
  t,
  onOpen,
  onToggleDay,
}: {
  monday: string;
  today: string;
  now: number | null;
  rules: AvailabilityRule[];
  lessons: Booking[];
  offOn: (date: string) => Off | null;
  lang: Locale;
  t: Tx;
  onOpen: (b: Booking) => void;
  onToggleDay: (date: string) => void;
}) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(monday, i));
  const weekLessons = lessons.filter((b) => {
    const d = kzDate(b.startsAt);
    return d >= monday && d <= days[6]!;
  });
  // Hours shown: 08–22 by default, widened to fit the working hours and the lessons of this week.
  let from = 8 * 60;
  let to = 22 * 60;
  for (const r of rules) {
    from = Math.min(from, toMin(r.start));
    to = Math.max(to, toMin(r.end));
  }
  for (const b of weekLessons) {
    from = Math.min(from, kzMinutes(b.startsAt));
    to = Math.max(to, Math.min(24 * 60, kzMinutes(b.startsAt) + (Date.parse(b.endsAt) - Date.parse(b.startsAt)) / 60_000));
  }
  const startH = Math.floor(from / 60);
  const hours = Array.from({ length: Math.ceil(to / 60) - startH }, (_, i) => startH + i);
  const y = (min: number) => ((min - startH * 60) / 60) * PX;
  const nowMin = now === null ? null : kzMinutes(now);

  return (
    <div className="-mx-3 mt-4 overflow-x-auto px-3 sm:mx-0 sm:px-0">
      <div className="grid min-w-[44rem] grid-cols-[3rem_repeat(7,minmax(0,1fr))]">
        <div className="border-b" />
        {days.map((d, i) => {
          const off = offOn(d);
          return (
            <div key={d} className="flex flex-col items-center gap-0.5 border-b px-1 pb-2 text-center">
              <span className={cn("text-xs", d === today ? "font-medium text-brand" : "text-muted-foreground")}>{t.short[i]}</span>
              <span className={cn("grid size-8 place-items-center rounded-full text-sm font-semibold", d === today && "bg-brand text-white")}>{Number(d.slice(8))}</span>
              {d >= today ? (
                <button
                  onClick={() => onToggleDay(d)}
                  className={cn("min-h-6 rounded-full px-2 text-[11px] font-medium", off ? "bg-sun-soft hover:brightness-95" : "text-muted-foreground hover:bg-muted hover:text-foreground")}
                >
                  {off ? t.openDay : t.closeDay}
                </button>
              ) : (
                <span className="min-h-6" />
              )}
            </div>
          );
        })}

        <div className="relative" style={{ height: hours.length * PX }}>
          {hours.map((h, i) =>
            i === 0 ? null : (
              <span key={h} className="absolute right-2 -translate-y-1/2 text-[11px] text-muted-foreground tabular-nums" style={{ top: i * PX }}>
                {String(h).padStart(2, "0")}:00
              </span>
            ),
          )}
        </div>
        {days.map((d) => {
          const off = offOn(d);
          const wd = weekdayOf(d);
          return (
            <div key={d} className={cn("relative border-l", off && "bg-stripes")} style={{ height: hours.length * PX }}>
              {hours.map((h, i) => (
                <div key={h} className="absolute inset-x-0 border-t border-border/60" style={{ top: i * PX }} />
              ))}
              {!off &&
                rules
                  .filter((r) => r.weekday === wd)
                  .map((r) => (
                    <div key={r.start} className="absolute inset-x-0.5 rounded-md bg-mint-soft/80 ring-1 ring-success/20" style={{ top: y(toMin(r.start)), height: y(toMin(r.end)) - y(toMin(r.start)) }} />
                  ))}
              {off && <span className="absolute inset-x-0 top-2 text-center text-xs font-medium text-muted-foreground">{t.closed}</span>}
              {d < today && <div className="absolute inset-0 bg-background/50" />}
              {d === today && nowMin !== null && (
                <div className="pointer-events-none absolute inset-x-0 z-20 h-0.5 bg-destructive" style={{ top: y(nowMin) }}>
                  <span className="absolute -top-1 -left-1 size-2.5 rounded-full bg-destructive" />
                </div>
              )}
              {weekLessons
                .filter((b) => kzDate(b.startsAt) === d)
                .map((b) => {
                  const len = (Date.parse(b.endsAt) - Date.parse(b.startsAt)) / 60_000;
                  return (
                    <button
                      key={b.id}
                      onClick={() => onOpen(b)}
                      className={cn(
                        "absolute inset-x-1 z-10 overflow-hidden rounded-lg px-1.5 py-1 text-left text-[11px] leading-tight shadow-sm transition hover:ring-2 hover:ring-brand/40",
                        isActive(b) ? "bg-brand text-white" : "bg-muted text-muted-foreground",
                      )}
                      style={{ top: y(kzMinutes(b.startsAt)) + 1, height: Math.max(22, (len / 60) * PX - 2) }}
                    >
                      <b className="block font-semibold">
                        {kzTime(b.startsAt, lang)} · {b.counterpart.displayName}
                      </b>
                      {b.plan && <span className="block truncate opacity-80">{b.plan.title}</span>}
                    </button>
                  );
                })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Month: every day with its lessons and working hours; a click opens that week. */
function MonthGrid({
  anchor,
  today,
  rules,
  lessons,
  offOn,
  lang,
  t,
  onPick,
}: {
  anchor: string;
  today: string;
  rules: AvailabilityRule[];
  lessons: Booking[];
  offOn: (date: string) => Off | null;
  lang: Locale;
  t: Tx;
  onPick: (date: string) => void;
}) {
  const month = anchor.slice(0, 7);
  const start = mondayOf(`${month}-01`);
  const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  const weeks = cells[35]!.slice(0, 7) === month ? 6 : 5;
  const byDay = new Map<string, Booking[]>();
  for (const b of [...lessons].sort((a, c) => a.startsAt.localeCompare(c.startsAt))) {
    const d = kzDate(b.startsAt);
    byDay.set(d, [...(byDay.get(d) ?? []), b]);
  }
  return (
    <div className="mt-4 overflow-hidden rounded-2xl border">
      <div className="grid grid-cols-7 bg-muted/60 text-center text-xs font-medium text-muted-foreground">
        {t.short.map((s) => (
          <span key={s} className="py-2">
            {s}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.slice(0, weeks * 7).map((d, i) => {
          const inMonth = d.slice(0, 7) === month;
          const off = offOn(d);
          const mine = sortRules(rules).filter((r) => r.weekday === weekdayOf(d));
          const list = byDay.get(d) ?? [];
          return (
            <button
              key={d}
              onClick={() => onPick(d)}
              className={cn(
                "flex min-h-20 min-w-0 flex-col items-stretch gap-1 border-t p-1 text-left text-[11px] transition hover:bg-brand-soft/40 sm:min-h-24 sm:p-1.5",
                i % 7 !== 0 && "border-l",
                !inMonth && "text-muted-foreground/50",
                off && "bg-stripes",
                d < today && "opacity-60",
              )}
            >
              <span className={cn("grid size-6 place-items-center rounded-full text-sm font-semibold", d === today && "bg-brand text-white")}>{Number(d.slice(8))}</span>
              {list.slice(0, 2).map((b) => (
                <span key={b.id} className={cn("truncate rounded px-1 py-0.5", isActive(b) ? "bg-brand text-white" : "bg-muted")}>
                  {kzTime(b.startsAt, lang)} <span className="hidden sm:inline">{b.counterpart.displayName}</span>
                </span>
              ))}
              {list.length > 2 && <span className="font-medium text-brand">{fill(t.more, { n: list.length - 2 })}</span>}
              {inMonth && list.length === 0 && (
                <span className={cn("mt-auto hidden truncate sm:block", off || !mine.length ? "text-muted-foreground" : "text-success")}>
                  {off ? t.closed : mine.length ? `${mine[0]!.start}–${mine[0]!.end}${mine.length > 1 ? ` +${mine.length - 1}` : ""}` : t.noHours}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** A lesson from the calendar: who, when, plan; enter the call or copy the student's call link. */
function LessonDialog({ b, lang, t, now, onClose }: { b: Booking; lang: Locale; t: Tx; now: number | null; onClose: () => void }) {
  const [copied, setCopied] = useState(false);
  const canEnter = isActive(b) && now !== null && now >= Date.parse(b.room.opensAt) && now < Date.parse(b.room.closesAt);
  const studentLink = typeof window === "undefined" ? "" : `${location.origin}${href(lang, `/app/room/${b.id}/check`)}`;
  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogTitle>
          {t.student}: {b.counterpart.displayName}
        </DialogTitle>
        <DialogDescription className="flex flex-wrap items-center gap-2">
          <ClockIcon className="size-4" />
          <span className="first-letter:uppercase">
            {kzDay(b.startsAt, lang, { weekday: "long", day: "numeric", month: "long" })}, {kzTime(b.startsAt, lang)}–{kzTime(b.endsAt, lang)}
          </span>
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs">{t.statuses[b.status] ?? b.status}</span>
        </DialogDescription>
        <p className="flex items-center gap-2 text-sm">
          <FileTextIcon className="size-4 text-muted-foreground" />
          {t.plan}: {b.plan ? <b className="font-medium">{b.plan.title}</b> : <span className="text-muted-foreground">{t.noPlan}</span>}
        </p>
        {isActive(b) && (
          <div className="grid gap-2 rounded-2xl bg-page p-3">
            {canEnter ? (
              <Link href={href(lang, `/tutor/room/${b.id}`)} className={cn(buttonVariants({ size: "lg" }), "h-11")}>
                <VideoIcon className="size-4" />
                {t.enter}
              </Link>
            ) : (
              <p className="text-sm text-muted-foreground">{fill(t.opensAt, { time: kzTime(b.room.opensAt, lang) })}</p>
            )}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-muted-foreground">{t.studentLink}</span>
              <button
                className="ml-auto inline-flex min-h-8 items-center gap-1 font-medium text-brand hover:underline"
                onClick={() => navigator.clipboard?.writeText(studentLink).then(() => setCopied(true), () => undefined)}
              >
                {copied ? <CheckIcon className="size-3.5" /> : <CopyIcon className="size-3.5" />}
                {copied ? t.copied : t.copyLink}
              </button>
            </div>
          </div>
        )}
        <Link href={href(lang, "/app/lessons")} className="text-sm font-medium text-brand hover:underline">
          {t.toLessons} →
        </Link>
      </DialogContent>
    </Dialog>
  );
}

/** The week template: windows per weekday, saved together. */
function HoursEditor({ schedule, t, lang, onSaved }: { schedule: TutorSchedule; t: Tx; lang: Locale; onSaved: (s: TutorSchedule) => void }) {
  const [rules, setRules] = useState<AvailabilityRule[]>(() => sortRules(schedule.rules));
  const [status, setStatus] = useState<{ kind: "idle" | "saving" | "saved" | "error"; text?: string }>({ kind: "idle" });
  const dirty = JSON.stringify(sortRules(rules)) !== JSON.stringify(sortRules(schedule.rules));
  const change = (next: AvailabilityRule[]) => {
    setRules(next);
    setStatus({ kind: "idle" });
  };
  const update = (i: number, patch: Partial<AvailabilityRule>) => change(rules.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  function check(): string | null {
    for (const [i, r] of rules.entries()) {
      const day = t.days[r.weekday - 1]!;
      if (toMin(r.end) <= toMin(r.start)) return fill(t.errOrder, { day });
      if (toMin(r.end) - toMin(r.start) < 50) return fill(t.errShort, { day });
      if (rules.some((o, j) => j !== i && o.weekday === r.weekday && toMin(o.start) < toMin(r.end) && toMin(o.end) > toMin(r.start))) return fill(t.errOverlap, { day });
    }
    return null;
  }

  async function save() {
    const problem = check();
    if (problem) return setStatus({ kind: "error", text: problem });
    setStatus({ kind: "saving" });
    try {
      const s = await api<TutorSchedule>("/me/schedule", { method: "PUT", body: { rules } });
      onSaved(s);
      setRules(sortRules(s.rules));
      setStatus({ kind: "saved" });
    } catch (err) {
      setStatus({ kind: "error", text: errorText(err, lang) });
    }
  }

  const monday = rules.filter((r) => r.weekday === 1);
  return (
    <>
      <p className="mt-0.5 text-sm text-muted-foreground">{t.hoursHint}</p>
      <div className="mt-3 divide-y">
        {t.days.map((name, d) => {
          const weekday = d + 1;
          const mine = rules.map((r, i) => ({ r, i })).filter((x) => x.r.weekday === weekday);
          return (
            <div key={weekday} className="grid gap-x-4 gap-y-1.5 py-3 sm:grid-cols-[8rem_1fr]">
              <span className="text-sm font-medium sm:pt-1.5">{name}</span>
              <div className="grid min-w-0 gap-2">
                {mine.length === 0 && <span className="pt-1.5 text-sm text-muted-foreground">{t.off}</span>}
                {mine.map(({ r, i }) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <select className={field} value={r.start} aria-label={`${name}: start`} onChange={(e) => update(i, { start: e.target.value })}>
                      {TIMES.slice(0, -1).map((h) => (
                        <option key={h}>{h}</option>
                      ))}
                    </select>
                    <span className="text-muted-foreground">–</span>
                    <select className={field} value={r.end} aria-label={`${name}: end`} onChange={(e) => update(i, { end: e.target.value })}>
                      {TIMES.slice(1).map((h) => (
                        <option key={h}>{h}</option>
                      ))}
                    </select>
                    <button
                      aria-label={`${name}: ✕`}
                      onClick={() => change(rules.filter((_, j) => j !== i))}
                      className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive"
                    >
                      <XIcon className="size-4" />
                    </button>
                  </div>
                ))}
                <button
                  className="inline-flex min-h-11 items-center justify-self-start text-sm font-medium text-brand hover:underline"
                  onClick={() => {
                    const last = mine.at(-1)?.r;
                    const start = last ? Math.min(toMin(last.end) + 60, 22 * 60) : 18 * 60;
                    change([...rules, { weekday, start: hh(start), end: hh(Math.min(start + 180, 24 * 60)) }]);
                  }}
                >
                  <PlusIcon className="mr-1 inline size-4" />
                  {t.add}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      {monday.length > 0 && (
        <button
          className={cn(buttonVariants({ variant: "outline" }), "mt-2 h-auto min-h-9 max-w-full py-1.5 whitespace-normal")}
          onClick={() => change([...rules.filter((r) => r.weekday === 1 || r.weekday > 5), ...[2, 3, 4, 5].flatMap((weekday) => monday.map((m) => ({ ...m, weekday })))])}
        >
          {t.copy}
        </button>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")} disabled={!dirty || status.kind === "saving"} onClick={save}>
          {t.saveWeek}
        </button>
        <span role="status" className={cn("text-sm", status.kind === "error" ? "text-destructive" : status.kind === "saved" && !dirty ? "text-success" : "text-muted-foreground")}>
          {status.kind === "error" ? (
            status.text
          ) : dirty ? (
            t.unsaved
          ) : status.kind === "saved" ? (
            <>
              <CheckIcon className="inline size-4" /> {t.saved}
            </>
          ) : null}
        </span>
      </div>
    </>
  );
}

/** Several days off in a row (a vacation); single days are closed in the calendar itself. */
function TimeOff({ schedule, today, t, lang, onChange }: { schedule: TutorSchedule; today: string; t: Tx; lang: Locale; onChange: (s: TutorSchedule) => void }) {
  const [away, setAway] = useState({ from: "", to: "" });
  const [error, setError] = useState<string | null>(null);

  async function add() {
    if (!away.from || !away.to || away.to < away.from) return;
    setError(null);
    try {
      onChange(await api<TutorSchedule>("/me/schedule/time-off", { body: { startsAt: kzMidnight(away.from), endsAt: kzMidnight(addDays(away.to, 1)) } }));
      setAway({ from: "", to: "" });
    } catch (err) {
      setError(errorText(err, lang));
    }
  }
  async function remove(id: string) {
    try {
      onChange(await api<TutorSchedule>(`/me/schedule/time-off/${id}`, { method: "DELETE" }));
    } catch (err) {
      setError(errorText(err, lang));
    }
  }

  return (
    <section className="rounded-3xl bg-background p-5 shadow-soft">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <CalendarOffIcon className="size-5 text-muted-foreground" />
        {t.away}
      </h2>
      <p className="mt-0.5 text-sm text-muted-foreground">{t.awayHint}</p>
      <ul className="mt-3 grid gap-2">
        {schedule.timeOff.length === 0 && <li className="text-sm text-muted-foreground">{t.noAway}</li>}
        {schedule.timeOff.map((o) => (
          <li key={o.id} className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2 text-sm">
            <span className="flex-1">
              {kzDay(o.startsAt, lang, { day: "numeric", month: "long" })} — {kzDay(new Date(Date.parse(o.endsAt) - 1), lang, { day: "numeric", month: "long" })}
            </span>
            <button aria-label="✕" onClick={() => remove(o.id)} className="grid size-8 place-items-center rounded-full text-muted-foreground hover:text-destructive">
              <Trash2Icon className="size-4" />
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <label className="grid gap-1">
          {t.from}
          <input type="date" className={field} min={today} value={away.from} onChange={(e) => setAway({ from: e.target.value, to: away.to && away.to >= e.target.value ? away.to : e.target.value })} />
        </label>
        <label className="grid gap-1">
          {t.to}
          <input type="date" className={field} min={away.from || today} value={away.to} onChange={(e) => setAway({ ...away, to: e.target.value })} />
        </label>
        <button className={cn(buttonVariants({ variant: "outline" }), "col-span-2 h-9")} disabled={!away.from || !away.to} onClick={add}>
          {t.addAway}
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-destructive">{error}</p>}
    </section>
  );
}
