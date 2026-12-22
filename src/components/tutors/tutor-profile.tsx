"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDownIcon, ArrowUpIcon, CameraIcon, CheckIcon, ExternalLinkIcon, EyeIcon, Loader2Icon, PlusIcon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type MyTutorProfile } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { useSession } from "@/components/app/session";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TutorPaymentSettings } from "./tutor-payment-settings";
import { EXPLAIN_LANG_NAMES, EXPLAIN_LANGS, type ExplainLanguage } from "./explain-langs";
import { type Cv, cvProgress, ENGLISH_LEVELS, ENGLISH_NAMES, type EnglishLevel, type Specialty, SPECIALTIES, SPECIALTY_NAMES, TutorCvView, TutorPhoto } from "./tutor-cv";

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ""));

const T = {
  ru: {
    title: "Мой профиль преподавателя",
    subtitle: "То, что видят ученики в каталоге: языки объяснения, о себе, цена урока. Здесь же ваша личная ссылка и подписка.",
    preview: "Как меня видят ученики",
    langs: "На каких языках вы объясняете",
    langsHint: "Отметьте все языки, на которых можете объяснять грамматику и слова. Первый — основной; порядок меняется стрелками. Ученики видят это на вашей карточке.",
    chosen: "Ваш порядок",
    none: "Пока ни одного языка — ученики не знают, на каком языке вы объясняете.",
    main: "основной",
    up: "Выше",
    down: "Ниже",
    remove: "Убрать",
    bio: "О себе",
    bioHint: "С кем любите работать, чем ваши уроки отличаются. Без телефонов и ссылок — общение только на платформе.",
    bioPh: "Например: 5 лет преподаю, IELTS 8.0, готовлю к собеседованиям и экзаменам.",
    save: "Сохранить",
    saved: "Сохранено",
    unsaved: "Есть несохранённые изменения",
    tutorsOnly: "Профиль есть только у преподавателей.",
    cvTitle: "Резюме для учеников",
    cvHint: "Ученики выбирают преподавателя по этому резюме. Заполните его как можно полнее — справа видно, как оно выглядит.",
    progress: "Профиль заполнен на {n}%",
    missing: "Добавьте: {list}",
    complete: "Отлично — профиль заполнен полностью.",
    photo: "Фото",
    photoHint: "Лицо крупно, светлый фон, улыбка. Видят все ученики. Без фото учеников выбирают реже.",
    photoAdd: "Загрузить фото",
    photoChange: "Сменить фото",
    photoRemove: "Убрать фото",
    photoFailed: "Не удалось загрузить фото. Попробуйте JPEG или PNG.",
    headline: "Заголовок",
    headlineHint: "Одна строка под именем: кто вы и чем сильны.",
    headlinePh: "Например: Готовлю к IELTS на 7+, 8 лет опыта",
    experience: "Опыт преподавания, лет",
    english: "Ваш уровень английского",
    specialties: "Чему учите",
    specialtiesHint: "До 8 направлений. Ученики фильтруют и ищут по ним.",
    certs: "Сертификаты",
    certsHint: "CELTA, TKT, IELTS и другие. Нажмите на подсказку или впишите свой.",
    certName: "Сертификат",
    certDetail: "Балл или год",
    education: "Образование",
    eduPlace: "Вуз",
    eduDegree: "Специальность",
    eduYear: "Год",
    work: "Где преподавали",
    workHint: "Школы, курсы, вузы, частная практика — до 4 мест.",
    workPlace: "Место",
    workRole: "Должность",
    workYears: "Годы, напр. 2018–2023",
    add: "Добавить",
    style: "Как проходят ваши уроки",
    styleHint: "Что ученик делает на уроке, сколько говорит, как вы исправляете ошибки, что задаёте домой.",
    stylePh: "Например: 70% урока говорим. Грамматику объясняю на примерах из вашей жизни, ошибки записываю и разбираем в конце.",
    livePreview: "Так вас видят ученики",
    saveAll: "Сохранить профиль",
  },
  kk: {
    title: "Оқытушы профилім",
    subtitle: "Оқушылар каталогта көретін нәрсе: түсіндіру тілдері, өзім туралы, сабақ бағасы. Жеке сілтемеңіз бен жазылымыңыз да осында.",
    preview: "Оқушылар мені қалай көреді",
    langs: "Қай тілдерде түсіндіресіз",
    langsHint: "Грамматика мен сөздерді түсіндіре алатын барлық тілді белгілеңіз. Біріншісі — негізгі; ретін көрсеткілермен өзгертіңіз. Оқушылар мұны карточкаңызда көреді.",
    chosen: "Сіздің ретіңіз",
    none: "Әзірге бір тіл де жоқ — оқушылар қай тілде түсіндіретініңізді білмейді.",
    main: "негізгі",
    up: "Жоғары",
    down: "Төмен",
    remove: "Алып тастау",
    bio: "Өзім туралы",
    bioHint: "Тәжірибе, сертификаттар, кіммен жұмыс істегенді ұнатасыз. Телефон мен сілтемесіз — байланыс тек платформада.",
    bioPh: "Мысалы: 5 жыл сабақ беремін, IELTS 8.0, сұхбат пен емтиханға дайындаймын.",
    save: "Сақтау",
    saved: "Сақталды",
    unsaved: "Сақталмаған өзгерістер бар",
    tutorsOnly: "Профиль тек оқытушыларда бар.",
    cvTitle: "Оқушыларға арналған түйіндеме",
    cvHint: "Оқушылар оқытушыны осы түйіндеме бойынша таңдайды. Барынша толық толтырыңыз — оң жақта қалай көрінетіні тұр.",
    progress: "Профиль {n}% толтырылды",
    missing: "Қосыңыз: {list}",
    complete: "Керемет — профиль толық толтырылды.",
    photo: "Фото",
    photoHint: "Бет анық, ашық фон, күлімсіреу. Барлық оқушы көреді. Фотосыз оқушылар сирек таңдайды.",
    photoAdd: "Фото жүктеу",
    photoChange: "Фотоны ауыстыру",
    photoRemove: "Фотоны алып тастау",
    photoFailed: "Фото жүктелмеді. JPEG не PNG көріңіз.",
    headline: "Тақырып",
    headlineHint: "Атыңыздың астындағы бір жол: кім екеніңіз және неде күштісіз.",
    headlinePh: "Мысалы: IELTS 7+ дайындаймын, 8 жыл тәжірибе",
    experience: "Сабақ беру тәжірибесі, жыл",
    english: "Ағылшын деңгейіңіз",
    specialties: "Неге үйретесіз",
    specialtiesHint: "8 бағытқа дейін. Оқушылар солар бойынша іздейді.",
    certs: "Сертификаттар",
    certsHint: "CELTA, TKT, IELTS т.б. Кеңесті басыңыз немесе өзіңіз жазыңыз.",
    certName: "Сертификат",
    certDetail: "Балл не жыл",
    education: "Білім",
    eduPlace: "ЖОО",
    eduDegree: "Мамандық",
    eduYear: "Жыл",
    work: "Қайда сабақ бердіңіз",
    workHint: "Мектеп, курс, ЖОО, жеке тәжірибе — 4 орынға дейін.",
    workPlace: "Орын",
    workRole: "Лауазым",
    workYears: "Жылдар, мыс. 2018–2023",
    add: "Қосу",
    style: "Сабағыңыз қалай өтеді",
    styleHint: "Оқушы сабақта не істейді, қанша сөйлейді, қателерді қалай түзейсіз, үйге не бересіз.",
    stylePh: "Мысалы: сабақтың 70%-ы сөйлесу. Грамматиканы өміріңізден мысалмен түсіндіремін.",
    livePreview: "Оқушылар сізді осылай көреді",
    saveAll: "Профильді сақтау",
  },
};

const field = "min-w-0 rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40";

/** Tutor: «Мой профиль» — the CV students see (photo, headline, certificates …), languages, price and Kaspi, invite link. */
export function TutorProfile({ lang }: { lang: Locale }) {
  const t = T[lang];
  const { me } = useSession();
  const [p, setP] = useState<MyTutorProfile | null>(null);
  const [loadError, setLoadError] = useState<unknown>(null);
  const [f, setF] = useState<CvForm | null>(null);
  const [state, setState] = useState<{ kind: "idle" | "saving" | "saved" | "error"; text?: string }>({ kind: "idle" });
  const [photoBusy, setPhotoBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = (x: MyTutorProfile) => {
    setP(x);
    setF(toForm(x));
  };
  useEffect(() => {
    let off = false;
    api<MyTutorProfile>("/me/tutor-profile")
      .then((x) => !off && load(x))
      .catch((err) => !off && setLoadError(err));
    return () => {
      off = true;
    };
  }, []);

  if (loadError) {
    const forbidden = loadError instanceof ApiError && loadError.code === "forbidden";
    return <p className="mx-auto mt-6 max-w-3xl rounded-2xl bg-muted p-4 text-sm">{forbidden ? t.tutorsOnly : errorText(loadError, lang)}</p>;
  }

  const dirty = p !== null && f !== null && JSON.stringify(toBody(f)) !== JSON.stringify(toBody(toForm(p)));
  const set = (patch: Partial<CvForm>) => {
    setF((cur) => (cur ? { ...cur, ...patch } : cur));
    setState({ kind: "idle" });
  };
  const langs = f?.explainLanguages ?? [];
  const toggle = (l: ExplainLanguage) => set({ explainLanguages: langs.includes(l) ? langs.filter((x) => x !== l) : [...langs, l] });
  const move = (i: number, by: -1 | 1) => {
    const next = [...langs];
    [next[i], next[i + by]] = [next[i + by]!, next[i]!];
    set({ explainLanguages: next });
  };

  async function save() {
    if (!f) return;
    setState({ kind: "saving" });
    try {
      load(await api<MyTutorProfile>("/me/tutor-profile", { method: "PUT", body: toBody(f) }));
      setState({ kind: "saved" });
    } catch (err) {
      setState({ kind: "error", text: errorText(err, lang) });
    }
  }

  async function uploadPhoto(file: File | undefined) {
    if (!file) return;
    setPhotoBusy(true);
    setState({ kind: "idle" });
    try {
      const blob = await squarePhoto(file);
      const res = await fetch("/api/v1/me/tutor-photo", { method: "PUT", credentials: "same-origin", headers: { "X-LSO-Client": "web", "Content-Type": "image/jpeg" }, body: blob });
      const data = (await res.json()) as MyTutorProfile & { error?: { code: string } };
      if (!res.ok) throw new ApiError(res.status, data.error?.code ?? "unknown");
      setP(data);
      setF((cur) => (cur ? { ...cur, photoUrl: data.photoUrl } : cur));
    } catch (err) {
      setState({ kind: "error", text: err instanceof ApiError && err.code !== "unknown" ? errorText(err, lang) : t.photoFailed });
    } finally {
      setPhotoBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }
  async function removePhoto() {
    setPhotoBusy(true);
    try {
      const x = await api<MyTutorProfile>("/me/tutor-photo", { method: "DELETE" });
      setP(x);
      setF((cur) => (cur ? { ...cur, photoUrl: null } : cur));
    } catch (err) {
      setState({ kind: "error", text: errorText(err, lang) });
    } finally {
      setPhotoBusy(false);
    }
  }

  const cv: Cv | null = f ? { ...f, displayName: me.displayName.split(/\s+/)[0] ?? "", experienceYears: f.experienceYears === "" ? null : Number(f.experienceYears) } : null;
  const progress = cv ? cvProgress(cv, lang) : null;

  return (
    <div className="mx-auto max-w-6xl pb-28">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
          <p className="mt-1 max-w-xl text-muted-foreground">{t.subtitle}</p>
        </div>
        <Link href={href(lang, `/tutors/${me.id}`)} target="_blank" className={cn(buttonVariants({ variant: "outline" }), "h-10")}>
          <ExternalLinkIcon className="size-4" />
          {t.preview}
        </Link>
      </div>

      {f && cv && progress && (
        <div className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="grid min-w-0 gap-6">
            {/* How full the CV is */}
            <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{fill(t.progress, { n: progress.percent })}</h2>
                <span className="text-sm font-semibold text-brand tabular-nums">{progress.percent}%</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-soft">
                <div className={cn("h-full rounded-full transition-all", progress.percent === 100 ? "bg-success" : "bg-brand")} style={{ width: `${progress.percent}%` }} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{progress.missing.length ? fill(t.missing, { list: progress.missing.join(", ") }) : t.complete}</p>
            </section>

            {/* Photo + headline + facts */}
            <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
              <h2 className="text-lg font-semibold">{t.cvTitle}</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">{t.cvHint}</p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <TutorPhoto name={cv.displayName} photoUrl={f.photoUrl} className="size-24 text-4xl" />
                <div className="grid gap-2">
                  <p className="text-sm font-medium">{t.photo}</p>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" className={cn(buttonVariants({ variant: "outline" }), "h-10")} disabled={photoBusy} onClick={() => fileRef.current?.click()}>
                      {photoBusy ? <Loader2Icon className="size-4 animate-spin" /> : <CameraIcon className="size-4" />}
                      {f.photoUrl ? t.photoChange : t.photoAdd}
                    </button>
                    {f.photoUrl && (
                      <button type="button" className={cn(buttonVariants({ variant: "ghost" }), "h-10 text-muted-foreground")} disabled={photoBusy} onClick={removePhoto}>
                        {t.photoRemove}
                      </button>
                    )}
                  </div>
                  <p className="max-w-sm text-xs text-muted-foreground">{t.photoHint}</p>
                  <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => uploadPhoto(e.target.files?.[0])} />
                </div>
              </div>

              <Field label={t.headline} hint={t.headlineHint} count={`${f.headline.length}/90`}>
                <input className={cn(field, "h-11 w-full text-base")} maxLength={90} value={f.headline} placeholder={t.headlinePh} onChange={(e) => set({ headline: e.target.value })} />
              </Field>

              <div className="mt-5 grid gap-5 sm:grid-cols-[180px_minmax(0,1fr)]">
                <label className="grid content-start gap-1.5 text-sm font-medium">
                  {t.experience}
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={60}
                    className={cn(field, "h-11 w-28 text-base")}
                    value={f.experienceYears}
                    onChange={(e) => set({ experienceYears: e.target.value === "" ? "" : String(Math.max(0, Math.min(60, Math.round(Number(e.target.value) || 0)))) })}
                  />
                </label>
                <div className="grid content-start gap-1.5">
                  <p className="text-sm font-medium">{t.english}</p>
                  <div className="flex flex-wrap gap-2">
                    {ENGLISH_LEVELS.map((l) => (
                      <Chip key={l} on={f.englishLevel === l} onClick={() => set({ englishLevel: f.englishLevel === l ? null : l })}>
                        {ENGLISH_NAMES[lang][l]}
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Specialties + certificates */}
            <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
              <h2 className="text-lg font-semibold">{t.specialties}</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">{t.specialtiesHint}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SPECIALTIES.map((sp) => {
                  const on = f.specialties.includes(sp);
                  return (
                    <Chip key={sp} on={on} tone="mint" disabled={!on && f.specialties.length >= 8} onClick={() => set({ specialties: on ? f.specialties.filter((x) => x !== sp) : [...f.specialties, sp] })}>
                      {SPECIALTY_NAMES[lang][sp]}
                    </Chip>
                  );
                })}
              </div>

              <h2 className="mt-7 text-lg font-semibold">{t.certs}</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">{t.certsHint}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {CERT_SUGGESTIONS.filter((c) => !f.certificates.some((x) => x.name.trim().toLowerCase() === c.toLowerCase())).map((c) => (
                  <button
                    key={c}
                    type="button"
                    disabled={f.certificates.length >= 8}
                    onClick={() => set({ certificates: [...f.certificates, { name: c, detail: "" }] })}
                    className="inline-flex h-8 items-center gap-1 rounded-full border border-dashed border-sun px-3 text-xs font-medium hover:bg-sun-soft disabled:opacity-40"
                  >
                    <PlusIcon className="size-3.5" />
                    {c}
                  </button>
                ))}
              </div>
              <Rows
                items={f.certificates}
                max={8}
                add={t.add}
                remove={t.remove}
                blank={{ name: "", detail: "" }}
                onChange={(certificates) => set({ certificates })}
                cols="sm:grid-cols-[minmax(0,1fr)_160px]"
                fields={[
                  { key: "name", ph: t.certName, max: 60 },
                  { key: "detail", ph: t.certDetail, max: 40 },
                ]}
              />
            </section>

            {/* About, lesson style */}
            <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
              <Field label={t.bio} hint={t.bioHint} count={`${f.bio.length}/600`} first>
                <textarea aria-label={t.bio} className={cn(field, "w-full text-base")} rows={4} maxLength={600} value={f.bio} placeholder={t.bioPh} onChange={(e) => set({ bio: e.target.value })} />
              </Field>
              <Field label={t.style} hint={t.styleHint} count={`${f.lessonStyle.length}/400`}>
                <textarea aria-label={t.style} className={cn(field, "w-full text-base")} rows={3} maxLength={400} value={f.lessonStyle} placeholder={t.stylePh} onChange={(e) => set({ lessonStyle: e.target.value })} />
              </Field>
            </section>

            {/* Work + education */}
            <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
              <h2 className="text-lg font-semibold">{t.work}</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">{t.workHint}</p>
              <Rows
                items={f.workHistory}
                max={4}
                add={t.add}
                remove={t.remove}
                blank={{ place: "", role: "", years: "" }}
                onChange={(workHistory) => set({ workHistory })}
                cols="sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_150px]"
                fields={[
                  { key: "place", ph: t.workPlace, max: 80 },
                  { key: "role", ph: t.workRole, max: 60 },
                  { key: "years", ph: t.workYears, max: 20 },
                ]}
              />
              <h2 className="mt-7 text-lg font-semibold">{t.education}</h2>
              <Rows
                items={f.education}
                max={3}
                add={t.add}
                remove={t.remove}
                blank={{ place: "", degree: "", year: "" }}
                onChange={(education) => set({ education })}
                cols="sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_90px]"
                fields={[
                  { key: "place", ph: t.eduPlace, max: 80 },
                  { key: "degree", ph: t.eduDegree, max: 80 },
                  { key: "year", ph: t.eduYear, max: 9 },
                ]}
              />
            </section>

            {/* Explanation languages */}
            <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
              <h2 className="text-lg font-semibold">{t.langs}</h2>
              <p className="mt-0.5 text-sm text-muted-foreground">{t.langsHint}</p>
              <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t.langs}>
                {EXPLAIN_LANGS.map((l) => (
                  <Chip key={l} on={langs.includes(l)} onClick={() => toggle(l)}>
                    {EXPLAIN_LANG_NAMES[lang][l]}
                  </Chip>
                ))}
              </div>
              <h3 className="mt-5 text-sm font-medium">{t.chosen}</h3>
              {langs.length === 0 ? (
                <p className="mt-1 rounded-xl bg-sun-soft px-3 py-2 text-sm">{t.none}</p>
              ) : (
                <ol className="mt-2 grid gap-1.5">
                  {langs.map((l, i) => (
                    <li key={l} className="flex items-center gap-2 rounded-xl bg-page px-3 py-1.5 text-sm">
                      <span className="w-5 text-muted-foreground tabular-nums">{i + 1}.</span>
                      <span className="flex-1 font-medium">
                        {EXPLAIN_LANG_NAMES[lang][l]}
                        {i === 0 && <span className="ml-2 rounded-full bg-mint-soft px-2 py-0.5 text-xs font-normal text-success">{t.main}</span>}
                      </span>
                      <IconButton label={t.up} disabled={i === 0} onClick={() => move(i, -1)}>
                        <ArrowUpIcon className="size-4" />
                      </IconButton>
                      <IconButton label={t.down} disabled={i === langs.length - 1} onClick={() => move(i, 1)}>
                        <ArrowDownIcon className="size-4" />
                      </IconButton>
                      <IconButton label={t.remove} onClick={() => toggle(l)}>
                        <XIcon className="size-4" />
                      </IconButton>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            <TutorPaymentSettings lang={lang} />
          </div>

          {/* Live preview */}
          <aside className="min-w-0 xl:sticky xl:top-20">
            <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
              <EyeIcon className="size-4" />
              {t.livePreview}
            </p>
            <div className="rounded-3xl bg-background p-5 shadow-soft ring-1 ring-brand/15">
              <TutorCvView cv={cv} lang={lang} />
            </div>
          </aside>
        </div>
      )}

      {/* Save bar */}
      {f && (
        <div className="fixed inset-x-0 bottom-16 z-40 border-t bg-background/95 backdrop-blur lg:bottom-0 lg:left-64">
          <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
            <p role="status" className={cn("min-w-0 flex-1 text-sm", state.kind === "error" ? "text-destructive" : state.kind === "saved" && !dirty ? "text-success" : "text-muted-foreground")}>
              {state.kind === "error" ? (
                state.text
              ) : dirty ? (
                t.unsaved
              ) : state.kind === "saved" ? (
                <span className="inline-flex items-center gap-1">
                  <CheckIcon className="size-4" /> {t.saved}
                </span>
              ) : null}
            </p>
            <button className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")} disabled={!dirty || state.kind === "saving"} onClick={save}>
              {state.kind === "saving" ? <Loader2Icon className="size-4 animate-spin" /> : null}
              {t.saveAll}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const CERT_SUGGESTIONS = ["CELTA", "DELTA", "TKT", "TESOL", "TEFL", "IELTS", "TOEFL", "CAE", "CPE"];

type CvForm = {
  bio: string;
  explainLanguages: ExplainLanguage[];
  headline: string;
  experienceYears: string;
  englishLevel: EnglishLevel | null;
  specialties: Specialty[];
  certificates: { name: string; detail: string }[];
  education: { place: string; degree: string; year: string }[];
  workHistory: { place: string; role: string; years: string }[];
  lessonStyle: string;
  photoUrl: string | null;
};

const toForm = (x: MyTutorProfile): CvForm => ({
  bio: x.bio,
  explainLanguages: x.explainLanguages,
  headline: x.headline,
  experienceYears: x.experienceYears == null ? "" : String(x.experienceYears),
  englishLevel: (x.englishLevel ?? null) as EnglishLevel | null,
  specialties: x.specialties,
  certificates: x.certificates,
  education: x.education,
  workHistory: x.workHistory,
  lessonStyle: x.lessonStyle,
  photoUrl: x.photoUrl,
});

/** What is saved: trimmed, empty rows dropped. */
const toBody = (f: CvForm) => ({
  bio: f.bio.trim(),
  explainLanguages: f.explainLanguages,
  headline: f.headline.trim(),
  experienceYears: f.experienceYears === "" ? null : Number(f.experienceYears),
  englishLevel: f.englishLevel,
  specialties: f.specialties,
  certificates: f.certificates.map((c) => ({ name: c.name.trim(), detail: c.detail.trim() })).filter((c) => c.name),
  education: f.education.map((e) => ({ place: e.place.trim(), degree: e.degree.trim(), year: e.year.trim() })).filter((e) => e.place),
  workHistory: f.workHistory.map((w) => ({ place: w.place.trim(), role: w.role.trim(), years: w.years.trim() })).filter((w) => w.place),
  lessonStyle: f.lessonStyle.trim(),
});

/** A square 512 px JPEG from the chosen photo (centre crop), so every card looks the same. */
async function squarePhoto(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const side = Math.min(bmp.width, bmp.height);
  const size = Math.min(512, side);
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  c.getContext("2d")!.drawImage(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side, 0, 0, size, size);
  bmp.close();
  return new Promise((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail(new Error("photo"))), "image/jpeg", 0.88));
}

function Field({ label, hint, count, first, children }: { label: string; hint: string; count?: string; first?: boolean; children: React.ReactNode }) {
  return (
    <div className={first ? "" : "mt-5"}>
      <p className="text-sm font-medium">{label}</p>
      <p className="mt-0.5 mb-2 text-xs text-muted-foreground">{hint}</p>
      {children}
      {count && <p className="mt-0.5 text-right text-xs text-muted-foreground tabular-nums">{count}</p>}
    </div>
  );
}

function Chip({ on, tone = "brand", disabled, onClick, children }: { on: boolean; tone?: "brand" | "mint"; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition disabled:opacity-40",
        on ? (tone === "mint" ? "border-success bg-success text-white" : "border-brand bg-brand text-white") : "border-input bg-background hover:border-brand/50",
      )}
    >
      {on && <CheckIcon className="size-4" />}
      {children}
    </button>
  );
}

/** Editable rows (certificates, education, work places): inputs side by side, remove on the right, «Добавить» below. */
function Rows<R extends Record<string, string>>({
  items,
  max,
  add,
  remove,
  blank,
  onChange,
  cols,
  fields,
}: {
  items: R[];
  max: number;
  add: string;
  remove: string;
  blank: R;
  onChange: (rows: R[]) => void;
  cols: string;
  fields: { key: keyof R & string; ph: string; max: number }[];
}) {
  return (
    <div className="mt-3 grid gap-2">
      {items.map((row, i) => (
        <div key={i} className="flex items-start gap-2 rounded-2xl bg-page p-2">
          <div className={cn("grid min-w-0 flex-1 gap-2", cols)}>
            {fields.map((fd) => (
              <input
                key={fd.key}
                aria-label={fd.ph}
                placeholder={fd.ph}
                maxLength={fd.max}
                value={row[fd.key]}
                onChange={(e) => onChange(items.map((r, j) => (j === i ? { ...r, [fd.key]: e.target.value } : r)))}
                className={cn(field, "h-10 w-full")}
              />
            ))}
          </div>
          <IconButton label={remove} onClick={() => onChange(items.filter((_, j) => j !== i))}>
            <XIcon className="size-4" />
          </IconButton>
        </div>
      ))}
      {items.length < max && (
        <button type="button" onClick={() => onChange([...items, { ...blank }])} className="inline-flex h-10 w-fit items-center gap-1.5 rounded-full px-3 text-sm font-medium text-brand hover:bg-brand-soft">
          <PlusIcon className="size-4" />
          {add}
        </button>
      )}
    </div>
  );
}

function IconButton({ label, disabled, onClick, children }: { label: string; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground disabled:opacity-30"
    >
      {children}
    </button>
  );
}
