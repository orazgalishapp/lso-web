"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckIcon, CircleDashedIcon, CircleIcon, Loader2Icon, RefreshCwIcon, SparklesIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { api } from "@/lib/api/client";
import type { components } from "@/lib/api/schema";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";

type Status = components["schemas"]["PlatformStatus"];
type Stage = Status["stages"][number];
type Item = Stage["items"][number];
type Numbers = Status["numbers"];

const T = {
  ru: {
    title: "Статус платформы",
    updated: "Обновлено {time}",
    refresh: "Обновить",
    overall: "запуск готов",
    stageNow: "Сейчас: {stage}",
    allDone: "Все этапы пройдены",
    steps: "{done} из {total} шагов",
    health: "Состояние",
    h: {
      api: "Сервер",
      database: "База данных",
      email: "Письма",
      video: "Видео",
      access: "Доступ к сайту",
      ai: "ИИ-учитель",
      codes: "Коды входа",
    },
    v: {
      ok: "работает",
      off: "выключено",
      smtp: "уходят по почте",
      log: "не отправляются",
      password: "закрытая бета (пароль)",
      open: "открыт для всех",
      aiOff: "ждёт ключ",
      codesScreen: "на экране (тест)",
      codesMail: "только письмом",
    },
    roadmap: "Этапы запуска",
    auto: "проверяется сама",
    manual: "отметьте вручную",
    mark: "Отметить",
    unmark: "Снять",
    notePh: "Заметка (необязательно)",
    doneOn: "готово {date}",
    week: "За последние 7 дней",
    noneWeek: "За неделю новых шагов нет.",
    numbers: "Цифры",
    n: {
      usersAll: "Пользователей",
      newUsers7d: "Новых за 7 дней",
      realStudents: "Учеников",
      teachersListed: "Преподавателей в списке",
      teachersWithHours: "С расписанием",
      lessonsDone: "Уроков проведено",
      lessons7d: "Уроков за 7 дней",
      upcoming: "Предстоящих уроков",
      sets: "Наборов и картинок",
      quizzes: "Квизов после уроков",
      games7d: "Игр за 7 дней",
      minutes7d: "Минут практики за 7 дней",
      paidSubs: "Оплаченных подписок",
    },
    weeks: "Прогресс по неделям",
    weeksHint: "Каждый понедельник сохраняется, как было. Текущая неделя — вживую.",
    thisWeek: "эта неделя",
    lessons: "уроков",
    users: "польз.",
    features: "Что есть на платформе",
    areas: { site: "Сайт", student: "Ученик", teacher: "Преподаватель", admin: "Админ" },
    fs: { live: "работает", partial: "с ограничением", later: "ещё нет" },
  },
  kk: {
    title: "Платформа күйі",
    updated: "Жаңартылды {time}",
    refresh: "Жаңарту",
    overall: "іске қосуға дайын",
    stageNow: "Қазір: {stage}",
    allDone: "Барлық кезең өтті",
    steps: "{total} қадамның {done}-і",
    health: "Жағдайы",
    h: {
      api: "Сервер",
      database: "Деректер базасы",
      email: "Хаттар",
      video: "Бейне",
      access: "Сайтқа кіру",
      ai: "ЖИ-мұғалім",
      codes: "Кіру кодтары",
    },
    v: {
      ok: "жұмыс істейді",
      off: "өшірулі",
      smtp: "поштамен кетеді",
      log: "жіберілмейді",
      password: "жабық бета (құпиясөз)",
      open: "барлығына ашық",
      aiOff: "кілтті күтуде",
      codesScreen: "экранда (тест)",
      codesMail: "тек хатпен",
    },
    roadmap: "Іске қосу кезеңдері",
    auto: "өзі тексеріледі",
    manual: "қолмен белгілеңіз",
    mark: "Белгілеу",
    unmark: "Алып тастау",
    notePh: "Ескертпе (міндетті емес)",
    doneOn: "дайын {date}",
    week: "Соңғы 7 күнде",
    noneWeek: "Аптада жаңа қадам жоқ.",
    numbers: "Сандар",
    n: {
      usersAll: "Пайдаланушылар",
      newUsers7d: "7 күнде жаңа",
      realStudents: "Оқушылар",
      teachersListed: "Тізімдегі мұғалімдер",
      teachersWithHours: "Кестесі бар",
      lessonsDone: "Өткен сабақтар",
      lessons7d: "7 күндегі сабақтар",
      upcoming: "Алдағы сабақтар",
      sets: "Жиындар мен суреттер",
      quizzes: "Сабақтан кейінгі квиздер",
      games7d: "7 күндегі ойындар",
      minutes7d: "7 күндегі жаттығу минуттары",
      paidSubs: "Төленген жазылымдар",
    },
    weeks: "Апталық прогресс",
    weeksHint: "Әр дүйсенбі қалай болғаны сақталады. Ағымдағы апта — тікелей.",
    thisWeek: "осы апта",
    lessons: "сабақ",
    users: "қолд.",
    features: "Платформада не бар",
    areas: { site: "Сайт", student: "Оқушы", teacher: "Мұғалім", admin: "Админ" },
    fs: { live: "жұмыс істейді", partial: "шектеумен", later: "әлі жоқ" },
  },
};
type Tx = (typeof T)["ru"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
const day = (iso: string, lang: Locale) => new Date(iso).toLocaleDateString(lang === "kk" ? "kk-KZ" : "ru-RU", { day: "numeric", month: "short", timeZone: "Asia/Almaty" });
const time = (iso: string, lang: Locale) =>
  new Date(iso).toLocaleString(lang === "kk" ? "kk-KZ" : "ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Almaty" });

/** Admin «Статус платформы»: where the launch stands, live health, numbers, weekly progress, and what the site has. */
export function PlatformStatusTab({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [s, setS] = useState<Status | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(async () => {
    setBusy(true);
    try {
      const r = await api<Status>("/admin/status");
      setS(r);
      setOpen((o) => o ?? r.current ?? r.stages.at(-1)?.key ?? null);
      setError(null);
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }, [lang]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load once on open
    void load();
  }, [load]);

  async function toggle(item: Item, note?: string) {
    try {
      setS(await api<Status>(`/admin/status/items/${item.key}`, { body: { done: !item.done, ...(note ? { note } : {}) } }));
    } catch (err) {
      setError(errorText(err, lang));
    }
  }

  if (!s) return error ? <p className="rounded-2xl bg-muted p-4 text-sm">{error}</p> : <Loader2Icon className="mx-auto mt-16 size-6 animate-spin text-muted-foreground" />;
  const current = s.stages.find((x) => x.key === s.current);

  return (
    <div className="grid gap-5">
      {/* Headline: overall ring + stage strip */}
      <section className="grid gap-5 rounded-3xl bg-background p-5 shadow-soft lg:grid-cols-[auto_1fr]">
        <div className="flex items-center gap-4">
          <Ring pct={s.pct} />
          <div>
            <h1 className="text-xl font-semibold">{t.title}</h1>
            <p className="text-sm text-muted-foreground">{current ? fill(t.stageNow, { stage: current.title[lang] }) : t.allDone}</p>
            <p className="text-sm text-muted-foreground">{fill(t.steps, { done: s.done, total: s.total })}</p>
            <button onClick={() => void load()} className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground" disabled={busy}>
              <RefreshCwIcon className={cn("size-3", busy && "animate-spin")} />
              {fill(t.updated, { time: time(s.generatedAt, lang) })}
            </button>
          </div>
        </div>
        <ol className="grid gap-2 sm:grid-cols-4">
          {s.stages.map((st, i) => {
            const done = st.done === st.total;
            const now = st.key === s.current;
            return (
              <li key={st.key}>
                <button
                  onClick={() => setOpen(st.key)}
                  className={cn(
                    "h-full w-full rounded-2xl border p-3 text-left transition",
                    open === st.key ? "border-brand ring-2 ring-brand/30" : "hover:border-brand/50",
                    done ? "bg-mint/10" : now ? "bg-brand-soft" : "bg-muted/40",
                  )}
                >
                  <span className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                    <span className={cn("grid size-5 place-items-center rounded-full text-[11px] text-white", done ? "bg-mint" : now ? "bg-brand" : "bg-muted-foreground/40")}>
                      {done ? <CheckIcon className="size-3" /> : i + 1}
                    </span>
                    {st.done}/{st.total}
                  </span>
                  <span className="mt-1 block text-sm leading-tight font-semibold">{st.title[lang]}</span>
                  <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-muted">
                    <span className={cn("block h-full rounded-full", done ? "bg-mint" : "bg-brand")} style={{ width: `${(st.done / st.total) * 100}%` }} />
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* The open stage with its steps */}
        <section className="rounded-3xl bg-background p-5 shadow-soft">
          <h2 className="font-semibold">{t.roadmap}</h2>
          {s.stages
            .filter((st) => st.key === open)
            .map((st) => (
              <div key={st.key} className="mt-3">
                <p className="text-lg font-semibold">{st.title[lang]}</p>
                <p className="text-sm text-muted-foreground">{st.goal[lang]}</p>
                <ul className="mt-3 grid gap-2">
                  {st.items.map((it) => (
                    <StepRow key={it.key} it={it} t={t} lang={lang} onToggle={toggle} />
                  ))}
                </ul>
              </div>
            ))}
        </section>

        <div className="grid content-start gap-5">
          {/* Health */}
          <section className="rounded-3xl bg-background p-5 shadow-soft">
            <h2 className="font-semibold">{t.health}</h2>
            <ul className="mt-3 grid gap-2 text-sm">
              <Health label={t.h.api} ok value={t.v.ok} />
              <Health label={t.h.database} ok={s.health.database} value={t.v.ok} />
              <Health label={t.h.email} ok={s.health.email === "smtp"} value={s.health.email === "smtp" ? t.v.smtp : t.v.log} />
              <Health label={t.h.codes} ok={!s.health.codesOnScreen} warn={s.health.codesOnScreen} value={s.health.codesOnScreen ? t.v.codesScreen : t.v.codesMail} />
              <Health label={t.h.video} ok={s.health.video} value={s.health.video ? t.v.ok : t.v.off} />
              <Health label={t.h.access} ok={s.health.access === "open"} warn={s.health.access === "password"} value={s.health.access === "open" ? t.v.open : t.v.password} />
              <Health label={t.h.ai} ok={s.health.ai} warn={!s.health.ai} value={s.health.ai ? t.v.ok : t.v.aiOff} />
            </ul>
          </section>
          {/* This week */}
          <section className="rounded-3xl bg-background p-5 shadow-soft">
            <h2 className="flex items-center gap-1.5 font-semibold">
              <SparklesIcon className="size-4 text-brand" />
              {t.week}
            </h2>
            {s.recent.length === 0 ? (
              <p className="mt-2 text-sm text-muted-foreground">{t.noneWeek}</p>
            ) : (
              <ul className="mt-2 grid gap-1.5 text-sm">
                {s.recent.map((r) => (
                  <li key={r.key} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-mint" />
                    <span>
                      {r.title[lang]} <span className="text-muted-foreground">· {r.stage[lang]} · {day(r.doneAt, lang)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>

      {/* Numbers */}
      <section className="rounded-3xl bg-background p-5 shadow-soft">
        <h2 className="font-semibold">{t.numbers}</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {(Object.keys(t.n) as (keyof Numbers & keyof Tx["n"])[]).map((k) => (
            <div key={k} className="rounded-2xl bg-muted/50 p-3">
              <p className="text-2xl font-semibold tabular-nums">{s.numbers[k].toLocaleString("ru-RU")}</p>
              <p className="text-xs leading-tight text-muted-foreground">{t.n[k]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly progress */}
      <section className="rounded-3xl bg-background p-5 shadow-soft">
        <h2 className="font-semibold">{t.weeks}</h2>
        <p className="text-xs text-muted-foreground">{t.weeksHint}</p>
        <Weeks weeks={s.weeks} t={t} lang={lang} />
      </section>

      {/* Feature map */}
      <section className="rounded-3xl bg-background p-5 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">{t.features}</h2>
          <div className="flex gap-3 text-xs text-muted-foreground">
            {(["live", "partial", "later"] as const).map((k) => (
              <span key={k} className="inline-flex items-center gap-1">
                <Dot status={k} />
                {t.fs[k]}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(["site", "student", "teacher", "admin"] as const).map((area) => {
            const list = s.features.filter((f) => f.area === area);
            const live = list.filter((f) => f.status === "live").length;
            return (
              <div key={area} className="rounded-2xl border p-3">
                <p className="flex items-center justify-between text-sm font-semibold">
                  {t.areas[area]}
                  <span className="text-xs font-normal text-muted-foreground">
                    {live}/{list.length}
                  </span>
                </p>
                <ul className="mt-2 grid gap-1.5 text-sm">
                  {list.map((f) => (
                    <li key={f.title.ru} className="flex items-start gap-2" title={f.note?.[lang]}>
                      <Dot status={f.status} className="mt-1.5" />
                      <span className={cn(f.status === "later" && "text-muted-foreground")}>
                        {f.title[lang]}
                        {f.note && <span className="block text-xs text-muted-foreground">{f.note[lang]}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function StepRow({ it, t, lang, onToggle }: { it: Item; t: Tx; lang: Locale; onToggle: (it: Item, note?: string) => Promise<void> }) {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const run = async () => {
    setBusy(true);
    await onToggle(it, note.trim() || undefined);
    setNote("");
    setBusy(false);
  };
  return (
    <li className={cn("rounded-2xl border p-3", it.done && "border-mint/40 bg-mint/5")}>
      <div className="flex items-start gap-3">
        <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full", it.done ? "bg-mint text-white" : "border-2 border-muted-foreground/30")}>
          {it.done ? <CheckIcon className="size-4" /> : it.auto ? <CircleDashedIcon className="size-3.5 text-muted-foreground" /> : <CircleIcon className="size-3 text-transparent" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-medium">{it.title[lang]}</p>
          <p className="text-xs text-muted-foreground">{it.hint[lang]}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            {it.done && it.doneAt ? fill(t.doneOn, { date: day(it.doneAt, lang) }) : it.auto ? t.auto : t.manual}
            {it.note && ` · ${it.note}`}
          </p>
          {!it.auto && !it.done && (
            <input
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={300}
              placeholder={t.notePh}
              className="mt-2 h-8 w-full rounded-lg border bg-background px-2 text-xs"
            />
          )}
        </div>
        {!it.auto && (
          <button
            disabled={busy}
            onClick={() => void run()}
            className={cn("shrink-0 rounded-full px-3 py-1 text-xs font-medium", it.done ? "border text-muted-foreground hover:bg-muted" : "bg-brand text-white hover:bg-brand/90")}
          >
            {it.done ? t.unmark : t.mark}
          </button>
        )}
      </div>
    </li>
  );
}

function Health({ label, ok, warn, value }: { label: string; ok: boolean; warn?: boolean; value: string }) {
  return (
    <li className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2">
        <span className={cn("size-2.5 rounded-full", ok ? "bg-mint" : warn ? "bg-amber-400" : "bg-destructive")} />
        {label}
      </span>
      <span className="text-right text-muted-foreground">{value}</span>
    </li>
  );
}

function Dot({ status, className }: { status: "live" | "partial" | "later"; className?: string }) {
  return <span className={cn("inline-block size-2.5 shrink-0 rounded-full", status === "live" ? "bg-mint" : status === "partial" ? "bg-amber-400" : "bg-muted-foreground/30", className)} />;
}

function Ring({ pct }: { pct: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 80 80" className="size-24 shrink-0" role="img" aria-label={`${pct}%`}>
      <circle cx="40" cy="40" r={r} fill="none" strokeWidth="8" className="stroke-muted" />
      <circle cx="40" cy="40" r={r} fill="none" strokeWidth="8" strokeLinecap="round" className="stroke-brand" strokeDasharray={`${(pct / 100) * c} ${c}`} transform="rotate(-90 40 40)" />
      <text x="40" y="44" textAnchor="middle" className="fill-foreground text-[16px] font-semibold">
        {pct}%
      </text>
    </svg>
  );
}

function Weeks({ weeks, t, lang }: { weeks: Status["weeks"]; t: Tx; lang: Locale }) {
  const shown = weeks.slice(-12);
  return (
    <div className="mt-4 flex items-end gap-2 overflow-x-auto pb-1">
      {shown.map((w) => (
        <div key={w.weekStart} className="flex w-16 shrink-0 flex-col items-center gap-1 text-center">
          <span className="text-xs font-semibold tabular-nums">{w.pct}%</span>
          <div className="flex h-28 w-8 items-end overflow-hidden rounded-lg bg-muted">
            <div className={cn("w-full rounded-lg", w.live ? "bg-brand" : "bg-brand/50")} style={{ height: `${Math.max(w.pct, 3)}%` }} />
          </div>
          <span className="text-[11px] leading-tight text-muted-foreground">{w.live ? t.thisWeek : day(w.weekStart, lang)}</span>
          <span className="text-[11px] leading-tight text-muted-foreground">
            {w.numbers.lessons7d} {t.lessons}
            <br />
            {w.numbers.usersAll} {t.users}
          </span>
        </div>
      ))}
    </div>
  );
}
