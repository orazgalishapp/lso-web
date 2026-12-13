"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, CheckIcon, PlusIcon, Trash2Icon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type AvailabilityRule, type TutorSchedule } from "@/lib/api/client";
import { TutorPaymentSettings } from "./tutor-payment-settings";
import { errorText } from "@/lib/api/messages";
import { addDays, kzDate, kzDay, kzMidnight } from "@/lib/kz-time";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const T = {
  ru: {
    back: "Мои уроки",
    title: "Моё расписание",
    subtitle: "Когда вы готовы вести уроки. Ученики видят только свободное время внутри этих часов. Время — Алматы (UTC+5).",
    week: "Рабочие часы по дням недели",
    weekHint: "Урок длится 50 минут; окно должно быть не короче урока. Уже записанные уроки останутся, даже если поменять часы.",
    days: ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"],
    off: "Выходной",
    add: "Добавить время",
    copy: "Как в понедельник — на все будни",
    saveWeek: "Сохранить расписание",
    saved: "Сохранено",
    unsaved: "Есть несохранённые изменения",
    errShort: "{day}: окно короче 50 минут.",
    errOrder: "{day}: конец раньше начала.",
    errOverlap: "{day}: окна пересекаются.",
    away: "Отпуск и выходные дни",
    awayHint: "В эти дни ученики не смогут записаться.",
    from: "С",
    to: "по (включительно)",
    addAway: "Закрыть дни",
    noAway: "Закрытых дней нет.",
    bio: "О себе",
    bioHint: "Ученики видят это в списке преподавателей. Без телефонов и ссылок — общение только на платформе.",
    bioPh: "Например: объясняю на казахском и русском, готовлю к собеседованиям.",
    saveBio: "Сохранить",
    tutorsOnly: "Расписание есть только у преподавателей.",
  },
  kk: {
    back: "Менің сабақтарым",
    title: "Менің кестем",
    subtitle: "Сабақ өткізуге дайын уақытыңыз. Оқушылар осы сағаттар ішіндегі бос уақытты ғана көреді. Уақыт — Алматы (UTC+5).",
    week: "Апта күндері бойынша жұмыс сағаттары",
    weekHint: "Сабақ 50 минут; терезе сабақтан қысқа болмауы керек. Жазылған сабақтар сағаттарды өзгертсеңіз де қалады.",
    days: ["Дүйсенбі", "Сейсенбі", "Сәрсенбі", "Бейсенбі", "Жұма", "Сенбі", "Жексенбі"],
    off: "Демалыс",
    add: "Уақыт қосу",
    copy: "Дүйсенбідегідей — барлық жұмыс күндеріне",
    saveWeek: "Кестені сақтау",
    saved: "Сақталды",
    unsaved: "Сақталмаған өзгерістер бар",
    errShort: "{day}: терезе 50 минуттан қысқа.",
    errOrder: "{day}: аяғы басынан ерте.",
    errOverlap: "{day}: терезелер қиылысады.",
    away: "Демалыс және жабық күндер",
    awayHint: "Бұл күндері оқушылар жазыла алмайды.",
    from: "Бастап",
    to: "дейін (қоса)",
    addAway: "Күндерді жабу",
    noAway: "Жабық күндер жоқ.",
    bio: "Өзім туралы",
    bioHint: "Оқушылар мұны мұғалімдер тізімінде көреді. Телефон мен сілтемесіз — байланыс тек платформада.",
    bioPh: "Мысалы: қазақ және орыс тілдерінде түсіндіремін, сұхбатқа дайындаймын.",
    saveBio: "Сақтау",
    tutorsOnly: "Кесте тек мұғалімдерде бар.",
  },
};

const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");
const toMin = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
/** 00:00 … 24:00 every 15 minutes. */
const TIMES = Array.from({ length: 97 }, (_, i) => `${String(Math.floor(i / 4)).padStart(2, "0")}:${String((i % 4) * 15).padStart(2, "0")}`);

const field = "min-w-0 rounded-xl border border-input bg-background px-2 py-1.5 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40";

function sortRules(r: AvailabilityRule[]) {
  return [...r].sort((a, b) => a.weekday - b.weekday || toMin(a.start) - toMin(b.start));
}

/** Tutor: week template, closed days and "about me". */
export function MySchedule({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [schedule, setSchedule] = useState<TutorSchedule | null>(null);
  const [rules, setRules] = useState<AvailabilityRule[]>([]);
  const [bio, setBio] = useState({ value: "", saved: "" });
  const [loadError, setLoadError] = useState<unknown>(null);
  const [weekStatus, setWeekStatus] = useState<{ kind: "idle" | "saving" | "saved" | "error"; text?: string }>({ kind: "idle" });
  const [bioStatus, setBioStatus] = useState<"idle" | "saving" | "saved">("idle");
  // Read on the client after load (not during prerender).
  const [today, setToday] = useState("");
  const [away, setAway] = useState({ from: "", to: "" });
  const [awayError, setAwayError] = useState<string | null>(null);

  useEffect(() => {
    let off = false;
    Promise.all([api<TutorSchedule>("/me/schedule"), api<{ bio: string }>("/me/tutor-profile")])
      .then(([s, p]) => {
        if (off) return;
        setToday(kzDate(Date.now()));
        setSchedule(s);
        setRules(sortRules(s.rules));
        setBio({ value: p.bio, saved: p.bio });
      })
      .catch((err) => !off && setLoadError(err));
    return () => {
      off = true;
    };
  }, []);

  const dirty = schedule !== null && JSON.stringify(sortRules(rules)) !== JSON.stringify(sortRules(schedule.rules));

  if (loadError) {
    const forbidden = loadError instanceof ApiError && loadError.code === "forbidden";
    return (
      <div className="mx-auto max-w-3xl">
        <BackLink lang={lang} text={t.back} />
        <p className="mt-6 rounded-2xl bg-muted p-4 text-sm">{forbidden ? t.tutorsOnly : errorText(loadError, lang)}</p>
      </div>
    );
  }
  if (!schedule) return <BackLink lang={lang} text={t.back} />;

  const change = (next: AvailabilityRule[]) => {
    setRules(next);
    setWeekStatus({ kind: "idle" });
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

  async function saveWeek() {
    const problem = check();
    if (problem) return setWeekStatus({ kind: "error", text: problem });
    setWeekStatus({ kind: "saving" });
    try {
      const s = await api<TutorSchedule>("/me/schedule", { method: "PUT", body: { rules } });
      setSchedule(s);
      setRules(sortRules(s.rules));
      setWeekStatus({ kind: "saved" });
    } catch (err) {
      setWeekStatus({ kind: "error", text: errorText(err, lang) });
    }
  }

  async function addAway() {
    if (!away.from || !away.to || away.to < away.from) return;
    setAwayError(null);
    try {
      setSchedule(await api<TutorSchedule>("/me/schedule/time-off", { body: { startsAt: kzMidnight(away.from), endsAt: kzMidnight(addDays(away.to, 1)) } }));
      setAway({ from: "", to: "" });
    } catch (err) {
      setAwayError(errorText(err, lang));
    }
  }

  async function removeAway(id: string) {
    try {
      setSchedule(await api<TutorSchedule>(`/me/schedule/time-off/${id}`, { method: "DELETE" }));
    } catch (err) {
      setAwayError(errorText(err, lang));
    }
  }

  async function saveBio() {
    setBioStatus("saving");
    try {
      const p = await api<{ bio: string }>("/me/tutor-profile", { method: "PUT", body: { bio: bio.value } });
      setBio({ value: p.bio, saved: p.bio });
      setBioStatus("saved");
    } catch (err) {
      setBioStatus("idle");
      alert(errorText(err, lang));
    }
  }

  const monday = rules.filter((r) => r.weekday === 1);

  return (
    <div className="mx-auto max-w-3xl">
      <BackLink lang={lang} text={t.back} />
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{t.title}</h1>
      <p className="mt-1 text-muted-foreground">{t.subtitle}</p>
      <TutorPaymentSettings lang={lang} />

      <section className="mt-6 rounded-3xl bg-background p-5 shadow-soft sm:p-6">
        <h2 className="text-lg font-semibold">{t.week}</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">{t.weekHint}</p>
        <div className="mt-4 divide-y">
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
                      const hh = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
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
          <button className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")} disabled={!dirty || weekStatus.kind === "saving"} onClick={saveWeek}>
            {t.saveWeek}
          </button>
          <span role="status" className={cn("text-sm", weekStatus.kind === "error" ? "text-destructive" : weekStatus.kind === "saved" && !dirty ? "text-success" : "text-muted-foreground")}>
            {weekStatus.kind === "error" ? weekStatus.text : dirty ? t.unsaved : weekStatus.kind === "saved" ? <><CheckIcon className="inline size-4" /> {t.saved}</> : null}
          </span>
        </div>
      </section>

      <section className="mt-4 rounded-3xl bg-background p-5 shadow-soft sm:p-6">
        <h2 className="text-lg font-semibold">{t.away}</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">{t.awayHint}</p>
        <ul className="mt-3 grid gap-2">
          {schedule.timeOff.length === 0 && <li className="text-sm text-muted-foreground">{t.noAway}</li>}
          {schedule.timeOff.map((o) => (
            <li key={o.id} className="flex items-center gap-2 rounded-xl bg-muted px-3 py-2 text-sm">
              <span className="flex-1">
                {kzDay(o.startsAt, lang, { day: "numeric", month: "long" })} — {kzDay(new Date(new Date(o.endsAt).getTime() - 1), lang, { day: "numeric", month: "long" })}
              </span>
              <button aria-label="✕" onClick={() => removeAway(o.id)} className="grid size-8 place-items-center rounded-full text-muted-foreground hover:text-destructive">
                <Trash2Icon className="size-4" />
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap items-end gap-2 text-sm">
          <label className="grid gap-1">
            {t.from}
            <input type="date" className={field} min={today} value={away.from} onChange={(e) => setAway({ from: e.target.value, to: away.to && away.to >= e.target.value ? away.to : e.target.value })} />
          </label>
          <label className="grid gap-1">
            {t.to}
            <input type="date" className={field} min={away.from || today} value={away.to} onChange={(e) => setAway({ ...away, to: e.target.value })} />
          </label>
          <button className={cn(buttonVariants({ variant: "outline" }), "h-9")} disabled={!away.from || !away.to} onClick={addAway}>
            {t.addAway}
          </button>
        </div>
        {awayError && <p className="mt-2 text-sm text-destructive">{awayError}</p>}
      </section>

      <section className="mt-4 rounded-3xl bg-background p-5 shadow-soft sm:p-6">
        <h2 className="text-lg font-semibold">{t.bio}</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">{t.bioHint}</p>
        <textarea
          aria-label={t.bio}
          className={cn(field, "mt-3 w-full")}
          rows={3}
          maxLength={600}
          value={bio.value}
          placeholder={t.bioPh}
          onChange={(e) => {
            setBio({ ...bio, value: e.target.value });
            setBioStatus("idle");
          }}
        />
        <div className="mt-2 flex items-center gap-3">
          <button className={cn(buttonVariants({ variant: "outline" }), "h-9")} disabled={bio.value === bio.saved || bioStatus === "saving"} onClick={saveBio}>
            {t.saveBio}
          </button>
          {bioStatus === "saved" && bio.value === bio.saved && (
            <span className="text-sm text-success">
              <CheckIcon className="inline size-4" /> {t.saved}
            </span>
          )}
        </div>
      </section>
    </div>
  );
}

function BackLink({ lang, text }: { lang: Locale; text: string }) {
  return (
    <Link href={href(lang, "/app/lessons")} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeftIcon className="size-4" />
      {text}
    </Link>
  );
}
