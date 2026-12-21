"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownIcon, ArrowUpIcon, CheckIcon, ExternalLinkIcon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type MyTutorProfile } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { useSession } from "@/components/app/session";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TutorPaymentSettings } from "./tutor-payment-settings";
import { EXPLAIN_LANG_NAMES, EXPLAIN_LANGS, type ExplainLanguage } from "./explain-langs";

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
    bioHint: "Опыт, сертификаты, с кем любите работать. Без телефонов и ссылок — общение только на платформе.",
    bioPh: "Например: 5 лет преподаю, IELTS 8.0, готовлю к собеседованиям и экзаменам.",
    save: "Сохранить",
    saved: "Сохранено",
    unsaved: "Есть несохранённые изменения",
    tutorsOnly: "Профиль есть только у преподавателей.",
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
  },
};

const field = "min-w-0 rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40";

/** Tutor: «Мой профиль» — explanation languages, about me, price and Kaspi, invite link, subscription. */
export function TutorProfile({ lang }: { lang: Locale }) {
  const t = T[lang];
  const { me } = useSession();
  const [p, setP] = useState<MyTutorProfile | null>(null);
  const [loadError, setLoadError] = useState<unknown>(null);
  const [langs, setLangs] = useState<ExplainLanguage[]>([]);
  const [bio, setBio] = useState("");
  const [state, setState] = useState<{ kind: "idle" | "saving" | "saved" | "error"; text?: string }>({ kind: "idle" });

  const load = (x: MyTutorProfile) => {
    setP(x);
    setLangs(x.explainLanguages);
    setBio(x.bio);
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

  const dirty = p !== null && (JSON.stringify(langs) !== JSON.stringify(p.explainLanguages) || bio.trim() !== p.bio);
  const edit = (next: ExplainLanguage[]) => {
    setLangs(next);
    setState({ kind: "idle" });
  };
  const toggle = (l: ExplainLanguage) => edit(langs.includes(l) ? langs.filter((x) => x !== l) : [...langs, l]);
  const move = (i: number, by: -1 | 1) => {
    const next = [...langs];
    [next[i], next[i + by]] = [next[i + by]!, next[i]!];
    edit(next);
  };

  async function save() {
    setState({ kind: "saving" });
    try {
      load(await api<MyTutorProfile>("/me/tutor-profile", { method: "PUT", body: { explainLanguages: langs, bio: bio.trim() } }));
      setState({ kind: "saved" });
    } catch (err) {
      setState({ kind: "error", text: errorText(err, lang) });
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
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

      {p && (
        <>
          <section className="mt-6 rounded-3xl bg-background p-5 shadow-soft sm:p-6">
            <h2 className="text-lg font-semibold">{t.langs}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">{t.langsHint}</p>
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t.langs}>
              {EXPLAIN_LANGS.map((l) => {
                const on = langs.includes(l);
                return (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(l)}
                    className={cn(
                      "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition",
                      on ? "border-brand bg-brand text-white" : "border-input bg-background hover:border-brand/50",
                    )}
                  >
                    {on && <CheckIcon className="size-4" />}
                    {EXPLAIN_LANG_NAMES[lang][l]}
                  </button>
                );
              })}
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

            <h2 className="mt-6 text-lg font-semibold">{t.bio}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">{t.bioHint}</p>
            <textarea
              aria-label={t.bio}
              className={cn(field, "mt-3 w-full")}
              rows={4}
              maxLength={600}
              value={bio}
              placeholder={t.bioPh}
              onChange={(e) => {
                setBio(e.target.value);
                setState({ kind: "idle" });
              }}
            />
            <p className="text-right text-xs text-muted-foreground tabular-nums">{bio.length}/600</p>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")} disabled={!dirty || state.kind === "saving"} onClick={save}>
                {state.kind === "saving" ? "…" : t.save}
              </button>
              <span role="status" className={cn("text-sm", state.kind === "error" ? "text-destructive" : state.kind === "saved" && !dirty ? "text-success" : "text-muted-foreground")}>
                {state.kind === "error" ? (
                  state.text
                ) : dirty ? (
                  t.unsaved
                ) : state.kind === "saved" ? (
                  <>
                    <CheckIcon className="inline size-4" /> {t.saved}
                  </>
                ) : null}
              </span>
            </div>
          </section>

          <TutorPaymentSettings lang={lang} />
        </>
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
