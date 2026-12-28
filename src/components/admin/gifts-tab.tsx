"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { api } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";
import { AT, ConfirmAction } from "./admin-more";

type Audience = {
  who: "all" | "filter" | "people";
  ids?: string[];
  tags?: string[];
  notTags?: string[];
  levels?: string[];
  interests?: string[];
  goals?: string[];
  explainLang?: "ru" | "kk";
  birthday?: "today" | "week" | "month";
  ageMin?: number;
  ageMax?: number;
  newerThanDays?: number;
  olderThanDays?: number;
  inactiveDays?: number;
  neverPaid?: true;
  noGiftDays?: number;
};
type Campaign = {
  id: string;
  name: string;
  lessons: number;
  clubPasses: number;
  validDays: number;
  maxGifts: number;
  auto: boolean;
  status: "active" | "paused" | "finished";
  audience: Audience;
  createdAt: string;
  given: number;
  started: number;
  bought: number;
  lastGivenAt: string | null;
};
type Page = { trialDays: number; lessonCostKzt: number; tags: { tag: string; students: number }[]; items: Campaign[] };
type Preview = { total: number; sample: { id: string; displayName: string; level: string | null }[]; lessonCostKzt: number };
type Found = { id: string; displayName: string; email: string | null };

const LEVELS = ["A1", "A2", "B1", "B2", "C1", "none"];

const T = {
  ru: {
    trialTitle: "Бесплатный период для новых учеников",
    trialNote: "Сколько дней после регистрации все уроки открыты бесплатно. 0 — выключить. Изменение действует только на тех, кто зарегистрируется после сохранения.",
    days: "дней",
    save: "Сохранить",
    saved: "Сохранено",
    giveTitle: "Подарить уроки",
    giveNote: "Выберите, кому и сколько. Уроки сразу появятся у ученика, ему придёт сообщение.",
    presets: "Готовые варианты",
    preset: { birthday: "День рождения", fresh: "Новички", sleeping: "Давно не занимались", all: "Все ученики" },
    presetName: { birthday: "Подарок на день рождения", fresh: "Подарок новичкам", sleeping: "Возвращайтесь к занятиям", all: "Подарок всем" },
    who: "Кому",
    whoOptions: { all: "Всем ученикам", filter: "По условиям", people: "Выбрать людей" },
    whoHint: "Ученик должен подходить под все выбранные условия сразу. Внутри одной строки достаточно любого.",
    tags: "Метки",
    noTags: "Меток пока нет. Поставить метку можно в карточке ученика: «Люди» → имя ученика.",
    notTags: "Кроме меток",
    birthday: "День рождения",
    birthdayOptions: { today: "сегодня", week: "в ближайшие 7 дней", month: "в этом месяце" },
    level: "Уровень",
    noLevel: "не определён",
    interests: "Интересы",
    goals: "Цель",
    lang: "Язык объяснений",
    langs: { ru: "русский", kk: "казахский" },
    age: "Возраст",
    from: "от",
    to: "до",
    newer: "Зарегистрировались за последние",
    older: "Зарегистрировались раньше чем",
    ago: "дней назад",
    inactive: "Не занимались дольше",
    neverPaid: "Ещё ни разу не платили",
    noGift: "Пропустить тех, кому уже дарили за последние",
    search: "Имя или email ученика",
    find: "Найти",
    notFound: "Никого не нашли.",
    chosen: "Выбраны",
    remove: "Убрать",
    what: "Что подарить",
    lessons: "Уроков с Асель",
    valid: "Действуют, дней",
    passes: "Пропусков в клуб",
    when: "Когда",
    once: "Один раз, сейчас",
    auto: "Автоматически",
    autoHint: "Подарок получат все, кто подходит сейчас, а потом каждый, кто начнёт подходить. Один ученик получает его один раз, на день рождения — раз в год.",
    max: "Не больше подарков",
    name: "Название (видите только вы)",
    fits: "Подходит учеников: {n}",
    pick: "Выберите хотя бы одно условие.",
    pickPeople: "Найдите и выберите учеников.",
    cost: "Если все пройдут уроки, это примерно {sum} ₸ расходов на ИИ (без голоса).",
    over: "Больше указанного предела: подарок получат {n}.",
    show: "Показать список",
    give: "Подарить",
    start: "Включить",
    confirmTitle: "Подарить уроки?",
    confirmText: "Учеников: {n}. Каждому уроков: {l}, на {d} дн. Отменить выданные уроки потом нельзя.",
    confirmAuto: "Сейчас подходит учеников: {n}. Каждому уроков: {l}, на {d} дн. Дальше подарки будут уходить сами, пока вы не поставите паузу.",
    done: "Готово. Подарено ученикам: {n}.",
    doneAuto: "Включено. Сейчас подарок получили: {n}. Дальше он будет выдаваться сам.",
    needName: "Впишите название, чтобы потом узнать этот подарок в списке.",
    list: "Все подарки",
    empty: "Подарков ещё не было.",
    status: { active: "работает", paused: "на паузе", finished: "завершён" },
    modeAuto: "автоматически",
    modeOnce: "один раз",
    given: "Получили",
    started: "Начали урок",
    bought: "Потом купили",
    pause: "Пауза",
    resume: "Продолжить",
    finish: "Завершить",
    finishText: "Новых подарков не будет, включить снова нельзя. Уже подаренные уроки останутся у учеников.",
    studentTags: "Метки",
    addTag: "Новая метка, например: vip",
    add: "Добавить",
    tagsNote: "Видят только администраторы. По меткам удобно выбирать, кому подарить уроки.",
    interestNames: { football: "Футбол", sport: "Спорт", music: "Музыка", films: "Фильмы и сериалы", games: "Игры", cooking: "Кулинария", travel: "Путешествия", tech: "IT и технологии", business: "Бизнес", fashion: "Мода", books: "Книги", science: "Наука" } as Record<string, string>,
    goalNames: { career: "Работа и карьера", relocation_study: "Переезд или учёба", travel: "Путешествия", conversation: "Разговорная практика" } as Record<string, string>,
  },
  kk: {
    trialTitle: "Жаңа оқушыларға тегін кезең",
    trialNote: "Тіркелгеннен кейін барлық сабақ неше күн тегін ашық болады. 0 — өшіру. Өзгеріс сақталғаннан кейін тіркелгендерге ғана қолданылады.",
    days: "күн",
    save: "Сақтау",
    saved: "Сақталды",
    giveTitle: "Сабақ сыйлау",
    giveNote: "Кімге және қанша екенін таңдаңыз. Сабақтар оқушыда бірден пайда болады, оған хабарлама келеді.",
    presets: "Дайын нұсқалар",
    preset: { birthday: "Туған күн", fresh: "Жаңадан келгендер", sleeping: "Көптен оқымағандар", all: "Барлық оқушы" },
    presetName: { birthday: "Туған күнге сыйлық", fresh: "Жаңа оқушыларға сыйлық", sleeping: "Сабаққа қайта оралыңыз", all: "Барлығына сыйлық" },
    who: "Кімге",
    whoOptions: { all: "Барлық оқушыға", filter: "Шарт бойынша", people: "Адамдарды таңдау" },
    whoHint: "Оқушы таңдалған барлық шартқа бірден сай болуы керек. Бір жолдың ішінде кез келгені жеткілікті.",
    tags: "Белгілер",
    noTags: "Әзірге белгі жоқ. Белгіні оқушының карточкасында қоюға болады: «Адамдар» → оқушының аты.",
    notTags: "Мына белгілерден басқа",
    birthday: "Туған күні",
    birthdayOptions: { today: "бүгін", week: "алдағы 7 күнде", month: "осы айда" },
    level: "Деңгей",
    noLevel: "анықталмаған",
    interests: "Қызығушылықтар",
    goals: "Мақсаты",
    lang: "Түсіндіру тілі",
    langs: { ru: "орысша", kk: "қазақша" },
    age: "Жасы",
    from: "бастап",
    to: "дейін",
    newer: "Соңғы күндерде тіркелгендер",
    older: "Мынадан бұрын тіркелгендер",
    ago: "күн бұрын",
    inactive: "Мынадан ұзақ оқымағандар",
    neverPaid: "Әлі бірде-бір рет төлемегендер",
    noGift: "Соңғы күндерде сыйлық алғандарды өткізіп жіберу",
    search: "Оқушының аты немесе email-ы",
    find: "Іздеу",
    notFound: "Ешкім табылмады.",
    chosen: "Таңдалғандар",
    remove: "Алып тастау",
    what: "Не сыйлаймыз",
    lessons: "Әсельмен сабақ саны",
    valid: "Жарамды мерзімі, күн",
    passes: "Клубқа рұқсат саны",
    when: "Қашан",
    once: "Бір рет, қазір",
    auto: "Автоматты түрде",
    autoHint: "Сыйлықты қазір сай келетіндердің бәрі, кейін сай келе бастағандардың әрқайсысы алады. Бір оқушы оны бір рет алады, туған күнге — жылына бір рет.",
    max: "Сыйлық саны ең көбі",
    name: "Атауы (тек сіз көресіз)",
    fits: "Сай келетін оқушылар: {n}",
    pick: "Кемінде бір шарт таңдаңыз.",
    pickPeople: "Оқушыларды тауып, таңдаңыз.",
    cost: "Барлығы сабақтарды өтсе, ЖИ шығыны шамамен {sum} ₸ (дауыссыз).",
    over: "Көрсетілген шектен көп: сыйлықты {n} оқушы алады.",
    show: "Тізімді көрсету",
    give: "Сыйлау",
    start: "Қосу",
    confirmTitle: "Сабақ сыйлаймыз ба?",
    confirmText: "Оқушылар: {n}. Әрқайсысына сабақ: {l}, мерзімі {d} күн. Берілген сабақтарды кейін қайтарып алуға болмайды.",
    confirmAuto: "Қазір сай келетін оқушылар: {n}. Әрқайсысына сабақ: {l}, мерзімі {d} күн. Әрі қарай сіз кідірткенше сыйлықтар өздігінен беріледі.",
    done: "Дайын. Сыйлық алған оқушылар: {n}.",
    doneAuto: "Қосылды. Қазір сыйлық алғандар: {n}. Әрі қарай ол өздігінен беріледі.",
    needName: "Кейін тізімнен табу үшін атауын жазыңыз.",
    list: "Барлық сыйлықтар",
    empty: "Әзірге сыйлық болған жоқ.",
    status: { active: "жұмыс істеп тұр", paused: "кідіртілген", finished: "аяқталған" },
    modeAuto: "автоматты",
    modeOnce: "бір рет",
    given: "Алды",
    started: "Сабақ бастады",
    bought: "Кейін сатып алды",
    pause: "Кідірту",
    resume: "Жалғастыру",
    finish: "Аяқтау",
    finishText: "Жаңа сыйлық берілмейді, қайта қосуға болмайды. Сыйланған сабақтар оқушыларда қалады.",
    studentTags: "Белгілер",
    addTag: "Жаңа белгі, мысалы: vip",
    add: "Қосу",
    tagsNote: "Тек әкімшілер көреді. Белгі арқылы кімге сабақ сыйлауды таңдау оңай.",
    interestNames: { football: "Футбол", sport: "Спорт", music: "Музыка", films: "Фильмдер мен сериалдар", games: "Ойындар", cooking: "Аспаздық", travel: "Саяхат", tech: "IT және технология", business: "Бизнес", fashion: "Сән", books: "Кітаптар", science: "Ғылым" } as Record<string, string>,
    goalNames: { career: "Жұмыс және мансап", relocation_study: "Көшу немесе оқу", travel: "Саяхат", conversation: "Сөйлеу практикасы" } as Record<string, string>,
  },
};
type Tx = (typeof T)["ru"];

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ""));
const box = "rounded-3xl bg-background p-5 shadow-soft";
const field = "h-10 rounded-xl border bg-background px-3 text-sm";

/** Only the conditions that are set; null = nothing chosen yet. */
function clean(a: Audience): Audience | null {
  if (a.who === "people") return a.ids?.length ? { who: "people", ids: a.ids } : null;
  if (a.who === "all") return { who: "all", ...(a.noGiftDays ? { noGiftDays: a.noGiftDays } : {}) };
  const set = Object.fromEntries(Object.entries(a).filter(([k, v]) => k !== "ids" && v !== undefined && v !== 0 && !(Array.isArray(v) && !v.length))) as Audience;
  return Object.keys(set).some((k) => k !== "who" && k !== "noGiftDays") ? set : null;
}

function describe(a: Audience, t: Tx): string {
  if (a.who === "all") return t.whoOptions.all;
  if (a.who === "people") return `${t.whoOptions.people}: ${a.ids?.length ?? 0}`;
  const d = (n?: number) => `${n} ${t.days}`;
  return [
    a.birthday && `${t.birthday}: ${t.birthdayOptions[a.birthday]}`,
    a.tags?.length && `${t.tags}: ${a.tags.join(", ")}`,
    a.notTags?.length && `${t.notTags}: ${a.notTags.join(", ")}`,
    a.levels?.length && `${t.level}: ${a.levels.map((l) => (l === "none" ? t.noLevel : l)).join(", ")}`,
    a.interests?.length && `${t.interests}: ${a.interests.map((i) => t.interestNames[i] ?? i).join(", ")}`,
    a.goals?.length && `${t.goals}: ${a.goals.map((i) => t.goalNames[i] ?? i).join(", ")}`,
    a.explainLang && `${t.lang}: ${t.langs[a.explainLang]}`,
    (a.ageMin || a.ageMax) && `${t.age}: ${a.ageMin ?? 16}–${a.ageMax ?? 100}`,
    a.newerThanDays && `${t.newer} ${d(a.newerThanDays)}`,
    a.olderThanDays && `${t.older} ${a.olderThanDays} ${t.ago}`,
    a.inactiveDays && `${t.inactive} ${d(a.inactiveDays)}`,
    a.neverPaid && t.neverPaid,
  ]
    .filter(Boolean)
    .join(" · ");
}

function Err({ error, lang }: { error: unknown; lang: Locale }) {
  return error ? <p role="alert" className="mt-3 rounded-2xl bg-destructive/10 p-3 text-sm text-destructive">{errorText(error, lang)}</p> : null;
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className={cn("min-h-9 rounded-full border px-3 py-1 text-sm", on ? "border-brand bg-brand text-white" : "bg-background hover:bg-muted")}>
      {children}
    </button>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="grid gap-2 sm:grid-cols-[11rem_1fr]">
      <p className="pt-2 text-sm font-medium">{label}</p>
      <div className="flex flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

function Num({ label, value, onChange, max = 365, className }: { label: string; value: number | undefined; onChange: (n: number | undefined) => void; max?: number; className?: string }) {
  return (
    <input
      aria-label={label}
      inputMode="numeric"
      className={cn(field, "w-20", className)}
      value={value ?? ""}
      onChange={(e) => {
        const s = e.target.value.replace(/\D/g, "");
        onChange(s ? Math.min(Number(s), max) : undefined);
      }}
    />
  );
}

export function GiftsTab({ lang, onOpen }: { lang: Locale; onOpen: (id: string) => void }) {
  const t = T[lang];
  const [page, setPage] = useState<Page | null>(null);
  const [error, setError] = useState<unknown>(null);
  const reload = useCallback(() => {
    api<Page>("/admin/gifts").then(setPage, setError);
  }, []);
  useEffect(reload, [reload]);
  return (
    <div className="grid gap-4">
      <Err error={error} lang={lang} />
      {page && (
        <>
          <GiveForm page={page} t={t} lang={lang} onOpen={onOpen} onGiven={reload} />
          <Campaigns items={page.items} t={t} lang={lang} onChanged={reload} />
          <Trial key={page.trialDays} days={page.trialDays} t={t} lang={lang} onSaved={reload} />
        </>
      )}
    </div>
  );
}

function Trial({ days, t, lang, onSaved }: { days: number; t: Tx; lang: Locale; onSaved: () => void }) {
  const [value, setValue] = useState<number | undefined>(days);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  async function save() {
    setBusy(true);
    setError(null);
    try {
      await api("/admin/gifts/trial", { body: { days: value ?? 0 } });
      onSaved();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className={box}>
      <h2 className="text-lg font-semibold">{t.trialTitle}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{t.trialNote}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
        <Num label={t.trialTitle} value={value} onChange={setValue} max={60} /> {t.days}
        <button className={buttonVariants()} disabled={busy || (value ?? 0) === days} onClick={() => void save()}>
          {t.save}
        </button>
      </div>
      <Err error={error} lang={lang} />
    </section>
  );
}

const START: Audience = { who: "filter", noGiftDays: 30 };

function GiveForm({ page, t, lang, onOpen, onGiven }: { page: Page; t: Tx; lang: Locale; onOpen: (id: string) => void; onGiven: () => void }) {
  const [a, setA] = useState<Audience>(START);
  const [people, setPeople] = useState<Found[]>([]);
  const [lessons, setLessons] = useState<number | undefined>(1);
  const [validDays, setValidDays] = useState<number | undefined>(14);
  const [passes, setPasses] = useState<number | undefined>(0);
  const [maxGifts, setMaxGifts] = useState<number | undefined>(100);
  const [auto, setAuto] = useState(false);
  const [name, setName] = useState("");
  const [seen, setSeen] = useState<{ key: string; data: Preview | null; error: unknown } | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const audience = useMemo(() => clean(a.who === "people" ? { who: "people", ids: people.map((p) => p.id) } : a), [a, people]);
  const key = audience ? JSON.stringify(audience) : "";
  useEffect(() => {
    if (!key) return;
    let live = true;
    const id = window.setTimeout(() => {
      api<Preview>("/admin/gifts/preview", { body: { audience: JSON.parse(key) as Audience } }).then(
        (data) => live && setSeen({ key, data, error: null }),
        (error: unknown) => live && setSeen({ key, data: null, error }),
      );
    }, 300);
    return () => {
      live = false;
      window.clearTimeout(id);
    };
  }, [key, page]);
  const now = key && seen?.key === key ? seen : null;
  const preview = now?.data ?? null;
  const n = preview ? Math.min(preview.total, maxGifts ?? 0) : 0;
  const ready = !!audience && !!preview && !!lessons && !!validDays && !!maxGifts && name.trim().length >= 2 && (auto || preview.total > 0);

  const set = (v: Partial<Audience>) => setA((x) => ({ ...x, ...v }));
  const toggle = (k: "tags" | "notTags" | "levels" | "interests" | "goals", v: string) =>
    setA((x) => ({ ...x, [k]: x[k]?.includes(v) ? x[k].filter((i) => i !== v) : [...(x[k] ?? []), v] }));

  function preset(p: keyof Tx["preset"]) {
    setMsg(null);
    setName(t.presetName[p]);
    setAuto(p === "birthday" || p === "fresh");
    setA(p === "birthday" ? { who: "filter", birthday: "today" } : p === "fresh" ? { who: "filter", newerThanDays: 1 } : p === "sleeping" ? { who: "filter", inactiveDays: 14, noGiftDays: 30 } : { who: "all", noGiftDays: 30 });
  }

  async function give() {
    const r = await api<{ given: number }>("/admin/gifts", { body: { name: name.trim(), lessons, clubPasses: passes ?? 0, validDays, maxGifts, auto: auto && a.who !== "people", audience } });
    setMsg(fill(auto && a.who !== "people" ? t.doneAuto : t.done, { n: r.given }));
    setA(START);
    setPeople([]);
    setName("");
    setAuto(false);
    onGiven();
  }

  return (
    <section className={box}>
      <h2 className="text-lg font-semibold">{t.giveTitle}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{t.giveNote}</p>
      {msg && <p role="status" className="mt-3 rounded-2xl bg-mint-soft p-3 text-sm text-success">{msg}</p>}
      <div className="mt-4 grid gap-4">
        <Row label={t.presets}>
          {(Object.keys(t.preset) as (keyof Tx["preset"])[]).map((p) => (
            <Chip key={p} on={false} onClick={() => preset(p)}>
              {t.preset[p]}
            </Chip>
          ))}
        </Row>
        <hr />
        <Row label={t.who}>
          {(["all", "filter", "people"] as const).map((w) => (
            <Chip key={w} on={a.who === w} onClick={() => set({ who: w })}>
              {t.whoOptions[w]}
            </Chip>
          ))}
        </Row>

        {a.who === "filter" && (
          <div className="grid gap-4 rounded-2xl bg-page p-4">
            <p className="text-sm text-muted-foreground">{t.whoHint}</p>
            <Row label={t.birthday}>
              {(["today", "week", "month"] as const).map((b) => (
                <Chip key={b} on={a.birthday === b} onClick={() => set({ birthday: a.birthday === b ? undefined : b })}>
                  {t.birthdayOptions[b]}
                </Chip>
              ))}
            </Row>
            <Row label={t.tags}>
              {page.tags.length === 0 && <p className="pt-2 text-sm text-muted-foreground">{t.noTags}</p>}
              {page.tags.map((x) => (
                <Chip key={x.tag} on={!!a.tags?.includes(x.tag)} onClick={() => toggle("tags", x.tag)}>
                  {x.tag} · {x.students}
                </Chip>
              ))}
            </Row>
            {page.tags.length > 0 && (
              <Row label={t.notTags}>
                {page.tags.map((x) => (
                  <Chip key={x.tag} on={!!a.notTags?.includes(x.tag)} onClick={() => toggle("notTags", x.tag)}>
                    {x.tag}
                  </Chip>
                ))}
              </Row>
            )}
            <Row label={t.level}>
              {LEVELS.map((l) => (
                <Chip key={l} on={!!a.levels?.includes(l)} onClick={() => toggle("levels", l)}>
                  {l === "none" ? t.noLevel : l}
                </Chip>
              ))}
            </Row>
            <Row label={t.interests}>
              {Object.entries(t.interestNames).map(([k, v]) => (
                <Chip key={k} on={!!a.interests?.includes(k)} onClick={() => toggle("interests", k)}>
                  {v}
                </Chip>
              ))}
            </Row>
            <Row label={t.goals}>
              {Object.entries(t.goalNames).map(([k, v]) => (
                <Chip key={k} on={!!a.goals?.includes(k)} onClick={() => toggle("goals", k)}>
                  {v}
                </Chip>
              ))}
            </Row>
            <Row label={t.lang}>
              {(["ru", "kk"] as const).map((l) => (
                <Chip key={l} on={a.explainLang === l} onClick={() => set({ explainLang: a.explainLang === l ? undefined : l })}>
                  {t.langs[l]}
                </Chip>
              ))}
            </Row>
            <Row label={t.age}>
              <span className="text-sm">{t.from}</span>
              <Num label={`${t.age} ${t.from}`} value={a.ageMin} onChange={(v) => set({ ageMin: v })} max={100} />
              <span className="text-sm">{t.to}</span>
              <Num label={`${t.age} ${t.to}`} value={a.ageMax} onChange={(v) => set({ ageMax: v })} max={100} />
            </Row>
            <Row label={t.newer}>
              <Num label={t.newer} value={a.newerThanDays} onChange={(v) => set({ newerThanDays: v })} /> <span className="text-sm">{t.days}</span>
            </Row>
            <Row label={t.older}>
              <Num label={t.older} value={a.olderThanDays} onChange={(v) => set({ olderThanDays: v })} /> <span className="text-sm">{t.ago}</span>
            </Row>
            <Row label={t.inactive}>
              <Num label={t.inactive} value={a.inactiveDays} onChange={(v) => set({ inactiveDays: v })} /> <span className="text-sm">{t.days}</span>
            </Row>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="size-4" checked={!!a.neverPaid} onChange={(e) => set({ neverPaid: e.target.checked || undefined })} />
              {t.neverPaid}
            </label>
          </div>
        )}
        {a.who === "people" && <PeoplePicker people={people} setPeople={setPeople} t={t} lang={lang} />}
        {a.who !== "people" && (
          <Row label={t.noGift}>
            <Num label={t.noGift} value={a.noGiftDays} onChange={(v) => set({ noGiftDays: v })} /> <span className="text-sm">{t.days}</span>
          </Row>
        )}
        <hr />
        <Row label={t.what}>
          {([
            [t.lessons, lessons, setLessons, 12],
            [t.valid, validDays, setValidDays, 90],
            [t.passes, passes, setPasses, 4],
          ] as const).map(([label, v, change, max]) => (
            <label key={label} className="grid gap-1 text-xs">
              {label}
              <Num label={label} value={v} onChange={change} max={max} className="w-36" />
            </label>
          ))}
        </Row>
        {a.who !== "people" && (
          <Row label={t.when}>
            <Chip on={!auto} onClick={() => setAuto(false)}>
              {t.once}
            </Chip>
            <Chip on={auto} onClick={() => setAuto(true)}>
              {t.auto}
            </Chip>
            {auto && <p className="basis-full text-sm text-muted-foreground">{t.autoHint}</p>}
          </Row>
        )}
        <Row label={t.max}>
          <Num label={t.max} value={maxGifts} onChange={setMaxGifts} max={10_000} className="w-28" />
        </Row>
        <Row label={t.name}>
          <input aria-label={t.name} className={cn(field, "w-full max-w-md")} maxLength={80} value={name} onChange={(e) => setName(e.target.value)} />
        </Row>

        <div className="rounded-2xl bg-page p-4">
          {!audience ? (
            <p className="text-sm text-muted-foreground">{a.who === "people" ? t.pickPeople : t.pick}</p>
          ) : (
            <>
              <p aria-live="polite" className="font-semibold">
                {fill(t.fits, { n: preview ? preview.total : "…" })}
              </p>
              {preview && preview.total > (maxGifts ?? 0) && <p className="mt-1 text-sm">{fill(t.over, { n })}</p>}
              {preview && n > 0 && <p className="mt-1 text-sm text-muted-foreground">{fill(t.cost, { sum: (n * (lessons ?? 0) * preview.lessonCostKzt).toLocaleString("ru-RU") })}</p>}
              {preview && preview.total > 0 && (
                <details className="mt-2 text-sm">
                  <summary className="cursor-pointer text-muted-foreground">{t.show}</summary>
                  <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                    {preview.sample.map((p) => (
                      <li key={p.id}>
                        <button type="button" className="text-brand hover:underline" onClick={() => onOpen(p.id)}>
                          {p.displayName}
                        </button>
                        {p.level && <span className="text-muted-foreground"> {p.level}</span>}
                      </li>
                    ))}
                    {preview.total > preview.sample.length && <li>…</li>}
                  </ul>
                </details>
              )}
            </>
          )}
          <Err error={now?.error} lang={lang} />
          {preview && name.trim().length < 2 && <p className="mt-2 text-sm">{t.needName}</p>}
          <div className="mt-3">
            <ConfirmAction
              t={AT[lang]}
              lang={lang}
              danger={false}
              title={t.confirmTitle}
              text={fill(auto && a.who !== "people" ? t.confirmAuto : t.confirmText, { n, l: lessons ?? 0, d: validDays ?? 0 })}
              onConfirm={give}
              trigger={(open) => (
                <button type="button" disabled={!ready} className={buttonVariants()} onClick={open}>
                  {auto && a.who !== "people" ? t.start : t.give}
                </button>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PeoplePicker({ people, setPeople, t, lang }: { people: Found[]; setPeople: (p: Found[]) => void; t: Tx; lang: Locale }) {
  const [q, setQ] = useState("");
  const [found, setFound] = useState<Found[] | null>(null);
  const [error, setError] = useState<unknown>(null);
  return (
    <div className="rounded-2xl bg-page p-4">
      <form
        className="flex flex-wrap gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          setError(null);
          api<{ items: Found[] }>(`/admin/users?${new URLSearchParams({ role: "student", limit: "20", ...(q.trim() ? { q: q.trim() } : {}) })}`).then((r) => setFound(r.items), setError);
        }}
      >
        <input aria-label={t.search} placeholder={t.search} className={cn(field, "min-w-60 flex-1")} value={q} onChange={(e) => setQ(e.target.value)} />
        <button className={buttonVariants({ variant: "outline" })}>{t.find}</button>
      </form>
      <Err error={error} lang={lang} />
      {found?.length === 0 && <p className="mt-3 text-sm text-muted-foreground">{t.notFound}</p>}
      <ul className="mt-3 grid gap-1 text-sm">
        {found
          ?.filter((f) => !people.some((p) => p.id === f.id))
          .map((f) => (
            <li key={f.id}>
              <button type="button" className="text-brand hover:underline" onClick={() => setPeople([...people, f])}>
                + {f.displayName}
              </button>{" "}
              <span className="text-muted-foreground">{f.email}</span>
            </li>
          ))}
      </ul>
      {people.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          {t.chosen}:
          {people.map((p) => (
            <button key={p.id} type="button" aria-label={`${t.remove}: ${p.displayName}`} className="rounded-full bg-brand px-3 py-1 text-white" onClick={() => setPeople(people.filter((x) => x.id !== p.id))}>
              {p.displayName} ×
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Campaigns({ items, t, lang, onChanged }: { items: Campaign[]; t: Tx; lang: Locale; onChanged: () => void }) {
  const [error, setError] = useState<unknown>(null);
  const setStatus = async (id: string, status: Campaign["status"]) => {
    await api(`/admin/gifts/${id}/status`, { body: { status } });
    onChanged();
  };
  return (
    <section className={box}>
      <h2 className="text-lg font-semibold">{t.list}</h2>
      <Err error={error} lang={lang} />
      {items.length === 0 && <p className="mt-2 text-sm text-muted-foreground">{t.empty}</p>}
      <ul className="mt-3 grid gap-3">
        {items.map((c) => (
          <li key={c.id} className="rounded-2xl border p-4 text-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">
                  {c.name}{" "}
                  <span className={cn("ml-1 rounded-full px-2 py-0.5 text-xs font-normal", c.status === "active" ? "bg-mint-soft text-success" : c.status === "paused" ? "bg-sun-soft" : "bg-muted text-muted-foreground")}>{t.status[c.status]}</span>
                </p>
                <p className="mt-1 text-muted-foreground">{describe(c.audience, t)}</p>
                <p className="mt-1 text-muted-foreground">
                  {t.lessons}: {c.lessons} · {t.valid}: {c.validDays} · {c.auto ? t.modeAuto : t.modeOnce} · {new Date(c.createdAt).toLocaleDateString(lang === "kk" ? "kk-KZ" : "ru-RU", { timeZone: "Asia/Almaty" })}
                </p>
              </div>
              <dl className="flex gap-5 text-center">
                {([
                  [t.given, c.given],
                  [t.started, c.started],
                  [t.bought, c.bought],
                ] as const).map(([label, v]) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="text-xs text-muted-foreground">{label}</dt>
                    <dd className="text-xl font-semibold tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {c.status !== "finished" && (
              <div className="mt-3 flex gap-2">
                <button className={buttonVariants({ variant: "outline", size: "sm" })} onClick={() => void setStatus(c.id, c.status === "active" ? "paused" : "active").catch(setError)}>
                  {c.status === "active" ? t.pause : t.resume}
                </button>
                <ConfirmAction
                  t={AT[lang]}
                  lang={lang}
                  title={t.finish}
                  text={t.finishText}
                  onConfirm={() => setStatus(c.id, "finished")}
                  trigger={(open) => (
                    <button className={buttonVariants({ variant: "outline", size: "sm" })} onClick={open}>
                      {t.finish}
                    </button>
                  )}
                />
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Labels in a student's card. */
export function StudentTags({ id, lang }: { id: string; lang: Locale }) {
  const t = T[lang];
  const [tags, setTags] = useState<string[] | null>(null);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  useEffect(() => {
    api<{ tags: string[] }>(`/admin/students/${id}/tags`).then((r) => setTags(r.tags), setError);
  }, [id]);
  async function save(next: string[]) {
    setBusy(true);
    setError(null);
    try {
      setTags((await api<{ tags: string[] }>(`/admin/students/${id}/tags`, { body: { tags: next } })).tags);
      setValue("");
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className={box}>
      <h3 className="font-semibold">{t.studentTags}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{t.tagsNote}</p>
      {!!tags?.length && (
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {tags.map((x) => (
            <button key={x} disabled={busy} aria-label={`${t.remove}: ${x}`} className="rounded-full bg-muted px-3 py-1 hover:bg-destructive/10" onClick={() => void save(tags.filter((y) => y !== x))}>
              {x} ×
            </button>
          ))}
        </div>
      )}
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (value.trim() && tags) void save([...tags, value]);
        }}
      >
        <input aria-label={t.addTag} placeholder={t.addTag} maxLength={40} className={cn(field, "min-w-0 flex-1")} value={value} onChange={(e) => setValue(e.target.value)} />
        <button disabled={busy || !tags || !value.trim()} className={buttonVariants({ variant: "outline" })}>
          {t.add}
        </button>
      </form>
      <Err error={error} lang={lang} />
    </section>
  );
}
