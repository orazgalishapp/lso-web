"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CopyIcon, ImageIcon, Loader2Icon, PencilIcon, PlusIcon, SendIcon, Trash2Icon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type Booking, type StudySet, type StudySetInput } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const T = {
  ru: {
    title: "Наборы и картинки",
    subtitle: "Свои наборы слов и картинки с подписями. Дайте их ученику — он получит письмо, карточки, режим «Учить» и квиз.",
    mine: "Мои наборы",
    shared: "Общие наборы",
    newWords: "Набор слов",
    newPicture: "Картинка с подписями",
    emptyMine: "Наборов пока нет. Сделайте первый — например, слова к теме урока.",
    emptyShared: "Другие преподаватели пока не поделились наборами.",
    by: "Автор: {name}",
    isShared: "Общий",
    edit: "Изменить",
    copy: "Копировать к себе",
    copied: "Скопировано в «Мои наборы»",
    remove: "Удалить",
    sure: "Удалить набор? Ученики, которым вы его дали, его больше не увидят.",
    give: "Дать ученику",
    pickStudent: "Ученик",
    given: "Отправлено — ученику придёт письмо",
    noStudents: "Дать набор можно ученику, с которым у вас есть урок.",
    who: "У кого",
    best: "{name}: {score}",
    notYet: "ещё не пробовал(а)",
    open: "Открыть",
    // editor
    setTitle: "Название",
    titlePh: "например: Еда и напитки",
    level: "Уровень",
    any: "любой",
    en: "English",
    tr: "Перевод",
    addRow: "Добавить слово",
    shareIt: "Поделиться с другими преподавателями",
    save: "Сохранить",
    cancel: "Отмена",
    upload: "Загрузить картинку",
    replace: "Заменить картинку",
    uploading: "Загружаем…",
    tooBig: "Картинка не подошла — нужен JPEG, PNG или WebP.",
    clickHint: "Нажмите на картинку, чтобы поставить точку, и подпишите её.",
    point: "Точка {n}",
    needWords: "Нужно хотя бы 2 слова с переводом.",
    needLabels: "Загрузите картинку и поставьте хотя бы 2 подписи.",
  },
  kk: {
    title: "Жиындар мен суреттер",
    subtitle: "Өз сөз жиындарыңыз бен белгілері бар суреттер. Оқушыға беріңіз — ол хат, карточкалар, «Үйрену» режимі мен квиз алады.",
    mine: "Менің жиындарым",
    shared: "Ортақ жиындар",
    newWords: "Сөз жиыны",
    newPicture: "Белгілері бар сурет",
    emptyMine: "Әзірге жиын жоқ. Біріншісін жасаңыз — мысалы, сабақ тақырыбының сөздері.",
    emptyShared: "Басқа мұғалімдер әлі жиындармен бөліспеді.",
    by: "Авторы: {name}",
    isShared: "Ортақ",
    edit: "Өзгерту",
    copy: "Өзіме көшіру",
    copied: "«Менің жиындарыма» көшірілді",
    remove: "Жою",
    sure: "Жиынды жоясыз ба? Сіз берген оқушылар оны енді көрмейді.",
    give: "Оқушыға беру",
    pickStudent: "Оқушы",
    given: "Жіберілді — оқушыға хат келеді",
    noStudents: "Жиынды сізбен сабағы бар оқушыға беруге болады.",
    who: "Кімде",
    best: "{name}: {score}",
    notYet: "әлі көрмеді",
    open: "Ашу",
    setTitle: "Атауы",
    titlePh: "мысалы: Тамақ пен сусындар",
    level: "Деңгей",
    any: "кез келген",
    en: "English",
    tr: "Аудармасы",
    addRow: "Сөз қосу",
    shareIt: "Басқа мұғалімдермен бөлісу",
    save: "Сақтау",
    cancel: "Болдырмау",
    upload: "Сурет жүктеу",
    replace: "Суретті ауыстыру",
    uploading: "Жүктеп жатырмыз…",
    tooBig: "Сурет сәйкес келмеді — JPEG, PNG немесе WebP керек.",
    clickHint: "Нүкте қою үшін суретті басыңыз және оған жазу жазыңыз.",
    point: "{n}-нүкте",
    needWords: "Аудармасы бар кемінде 2 сөз керек.",
    needLabels: "Суретті жүктеп, кемінде 2 белгі қойыңыз.",
  },
};
type Tx = (typeof T)["ru"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
/** «2 слова», «5 слов», «1 подпись» (Kazakh nouns do not change after a number). */
function count(lang: Locale, n: number, kind: "words" | "labels") {
  if (lang === "kk") return `${n} ${kind === "words" ? "сөз" : "белгі"}`;
  const forms = kind === "words" ? ["слово", "слова", "слов"] : ["подпись", "подписи", "подписей"];
  const m10 = n % 10, m100 = n % 100;
  const f = m10 === 1 && m100 !== 11 ? 0 : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 1 : 2;
  return `${n} ${forms[f]}`;
}
export const setSize = (lang: Locale, s: StudySet) => (s.kind === "words" ? count(lang, s.words.length, "words") : count(lang, s.labels.length, "labels"));
type Label = StudySetInput["labels"] extends (infer L)[] | undefined ? L : never;

export const pictureUrl = (id: string) => `/api/v1/study-pictures/${id}`;

/** Shrinks a photo in the browser (longest side ≤ 1600 px, WebP/JPEG) so it fits the 1 MB limit. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  for (const q of [0.85, 0.7, 0.55]) {
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/webp", q));
    if (blob && blob.type === "image/webp" && blob.size < 1_000_000) return blob;
    const jpg = await new Promise<Blob | null>((r) => c.toBlob(r, "image/jpeg", q));
    if (jpg && jpg.size < 1_000_000) return jpg;
  }
  throw new Error("too_big");
}

/** Tutor «Наборы и картинки»: my sets and shared ones; make, edit, share, copy, give to a student. */
export function StudySets({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [scope, setScope] = useState<"mine" | "shared">("mine");
  const [items, setItems] = useState<StudySet[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<StudySet | "words" | "picture" | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [students, setStudents] = useState<{ id: string; name: string }[]>([]);

  const load = useCallback(async () => {
    setError(null);
    try {
      setItems((await api<{ items: StudySet[] }>(`/study-sets?scope=${scope}`)).items);
    } catch (err) {
      setError(errorText(err, lang));
    }
  }, [scope, lang]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load on open and when the tab changes
    void load();
  }, [load]);
  useEffect(() => {
    // My students = people I have (or had) lessons with.
    Promise.all([api<{ items: Booking[] }>("/bookings?when=upcoming"), api<{ items: Booking[] }>("/bookings?when=past")])
      .then(([u, p]) => {
        const m = new Map<string, string>();
        for (const b of [...u.items, ...p.items]) if (b.myRole === "tutor") m.set(b.counterpart.id, b.counterpart.displayName || "—");
        setStudents([...m].map(([id, name]) => ({ id, name })));
      })
      .catch(() => undefined);
  }, []);
  const say = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2600);
  };

  if (editing)
    return (
      <Editor
        lang={lang}
        t={t}
        initial={typeof editing === "string" ? { kind: editing } : editing}
        onClose={() => setEditing(null)}
        onSaved={() => {
          setEditing(null);
          setScope("mine");
          void load();
        }}
      />
    );

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
      <p className="mt-1 text-muted-foreground">{t.subtitle}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" className="inline-flex rounded-full bg-background p-1 shadow-soft">
          {(["mine", "shared"] as const).map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={scope === k}
              onClick={() => setScope(k)}
              className={cn("rounded-full px-4 py-1.5 text-sm font-medium transition", scope === k ? "bg-brand text-white" : "text-muted-foreground hover:text-foreground")}
            >
              {t[k]}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setEditing("words")}>
            <PlusIcon className="size-4" />
            {t.newWords}
          </Button>
          <Button variant="outline" onClick={() => setEditing("picture")}>
            <ImageIcon className="size-4" />
            {t.newPicture}
          </Button>
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        {error && <p className="rounded-2xl bg-muted p-4 text-sm">{error}</p>}
        {!items && !error && <Loader2Icon className="mx-auto my-10 size-6 animate-spin text-muted-foreground" />}
        {items?.length === 0 && <p className="rounded-3xl bg-background p-6 text-center text-muted-foreground shadow-soft">{scope === "mine" ? t.emptyMine : t.emptyShared}</p>}
        {items?.map((s) => (
          <SetCard
            key={s.id}
            s={s}
            t={t}
            lang={lang}
            students={students}
            onEdit={() => setEditing(s)}
            onToast={say}
            onChanged={() => void load()}
          />
        ))}
      </div>
      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-4 py-2 text-sm text-background shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

function SetCard({
  s,
  t,
  lang,
  students,
  onEdit,
  onToast,
  onChanged,
}: {
  s: StudySet;
  t: Tx;
  lang: Locale;
  students: { id: string; name: string }[];
  onEdit: () => void;
  onToast: (m: string) => void;
  onChanged: () => void;
}) {
  const [giving, setGiving] = useState(false);
  const [student, setStudent] = useState("");
  const [who, setWho] = useState<{ studentId: string; firstName: string; bestScore: number | null; total: number | null }[] | null>(null);
  const act = async (f: () => Promise<unknown>, ok?: string) => {
    try {
      await f();
      if (ok) onToast(ok);
      onChanged();
    } catch (err) {
      onToast(errorText(err, lang));
    }
  };
  const loadWho = useCallback(() => {
    if (!s.mine) return;
    api<{ items: NonNullable<typeof who> }>(`/study-sets/${s.id}/assignees`)
      .then((r) => setWho(r.items))
      .catch(() => undefined);
  }, [s.id, s.mine]);
  useEffect(loadWho, [loadWho]);

  return (
    <article className="rounded-3xl bg-background p-5 shadow-soft">
      <div className="flex gap-4">
        {s.kind === "picture" && s.pictureId ? (
          // eslint-disable-next-line @next/next/no-img-element -- private picture from our API
          <img src={pictureUrl(s.pictureId)} alt="" className="size-16 shrink-0 rounded-xl object-cover" />
        ) : (
          <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-brand-soft text-lg font-semibold text-brand-dark">Aa</span>
        )}
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{s.title}</p>
          <p className="text-sm text-muted-foreground">
            {setSize(lang, s)}
            {s.level && ` · ${s.level}`}
            {s.shared && s.mine && ` · ${t.isShared}`}
            {!s.mine && s.by && ` · ${fill(t.by, { name: s.by })}`}
          </p>
          <p className="mt-1 truncate text-sm">{s.kind === "words" ? s.words.map((w) => w.en).join(", ") : s.labels.map((l) => l.en).join(", ")}</p>
        </div>
      </div>
      {who && who.length > 0 && (
        <p className="mt-3 text-xs text-muted-foreground">
          {t.who}: {who.map((w) => fill(t.best, { name: w.firstName, score: w.bestScore === null ? t.notYet : `${w.bestScore}/${w.total}` })).join(" · ")}
        </p>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <Link href={`${href(lang, "/app/lessons/practice")}?set=${s.id}`} className={cn(buttonVariants({ variant: "outline" }), "h-9")}>
          {t.open}
        </Link>
        {s.mine ? (
          <>
            <Button className="h-9" onClick={() => setGiving((g) => !g)}>
              <SendIcon className="size-4" />
              {t.give}
            </Button>
            <Button variant="outline" className="h-9" onClick={onEdit}>
              <PencilIcon className="size-4" />
              {t.edit}
            </Button>
            <Button variant="ghost" className="h-9 text-muted-foreground" onClick={() => confirm(t.sure) && void act(() => api(`/study-sets/${s.id}`, { method: "DELETE" }))}>
              <Trash2Icon className="size-4" />
              {t.remove}
            </Button>
          </>
        ) : (
          <Button variant="outline" className="h-9" onClick={() => void act(() => api(`/study-sets/${s.id}/copy`, { method: "POST" }), t.copied)}>
            <CopyIcon className="size-4" />
            {t.copy}
          </Button>
        )}
      </div>
      {giving &&
        (students.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">{t.noStudents}</p>
        ) : (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <select aria-label={t.pickStudent} value={student} onChange={(e) => setStudent(e.target.value)} className="h-10 rounded-xl border bg-background px-3 text-sm">
              <option value="">{t.pickStudent}…</option>
              {students.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
            <Button
              className="h-10"
              disabled={!student}
              onClick={() =>
                void act(async () => {
                  await api(`/study-sets/${s.id}/assign`, { body: { studentId: student } });
                  setGiving(false);
                  setStudent("");
                  loadWho();
                }, t.given)
              }
            >
              {t.give}
            </Button>
          </div>
        ))}
    </article>
  );
}

function Editor({
  lang,
  t,
  initial,
  onClose,
  onSaved,
}: {
  lang: Locale;
  t: Tx;
  initial: StudySet | { kind: "words" | "picture" };
  onClose: () => void;
  onSaved: () => void;
}) {
  const existing = "id" in initial ? initial : null;
  const kind = initial.kind;
  const [title, setTitle] = useState(existing?.title ?? "");
  const [level, setLevel] = useState<string>(existing?.level ?? "");
  const [words, setWords] = useState<{ en: string; tr: string }[]>(existing?.words.length ? existing.words : [{ en: "", tr: "" }, { en: "", tr: "" }, { en: "", tr: "" }]);
  const [pictureId, setPictureId] = useState<string | null>(existing?.pictureId ?? null);
  const [labels, setLabels] = useState<Label[]>(existing?.labels ?? []);
  const [shared, setShared] = useState(existing?.shared ?? false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function upload(file: File) {
    setBusy(true);
    setError(null);
    try {
      const blob = await shrink(file);
      const res = await fetch("/api/v1/study-pictures", { method: "POST", credentials: "same-origin", headers: { "X-LSO-Client": "web", "Content-Type": blob.type }, body: blob });
      const data = (await res.json()) as { id?: string; error?: { code: string } };
      if (!res.ok || !data.id) throw new ApiError(res.status, data.error?.code ?? "unknown");
      setPictureId(data.id);
    } catch (err) {
      setError(err instanceof ApiError ? errorText(err, lang) : t.tooBig);
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    const cleanWords = words.filter((w) => w.en.trim() && w.tr.trim());
    const cleanLabels = labels.filter((l) => l.en.trim());
    if (kind === "words" && cleanWords.length < 2) return setError(t.needWords);
    if (kind === "picture" && (!pictureId || cleanLabels.length < 2)) return setError(t.needLabels);
    const body: StudySetInput = { kind, title: title.trim() || (kind === "words" ? t.newWords : t.newPicture), level: (level || null) as StudySetInput["level"], words: cleanWords, pictureId, labels: cleanLabels, shared };
    setBusy(true);
    setError(null);
    try {
      await api(existing ? `/study-sets/${existing.id}` : "/study-sets", { method: existing ? "PUT" : "POST", body });
      onSaved();
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  const input = "h-10 min-w-0 rounded-xl border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-brand/40";
  return (
    <div className="mx-auto max-w-3xl">
      <button onClick={onClose} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <XIcon className="size-4" />
        {t.cancel}
      </button>
      <h1 className="mt-1 text-2xl font-semibold">{kind === "words" ? t.newWords : t.newPicture}</h1>
      <div className="mt-4 grid gap-4 rounded-3xl bg-background p-5 shadow-soft">
        <div className="grid gap-3 sm:grid-cols-[1fr_10rem]">
          <label className="grid gap-1 text-sm font-medium">
            {t.setTitle}
            <input className={input} value={title} maxLength={120} placeholder={t.titlePh} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label className="grid gap-1 text-sm font-medium">
            {t.level}
            <select className={input} value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="">{t.any}</option>
              {["A1", "A2", "B1", "B2", "C1"].map((l) => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </label>
        </div>

        {kind === "words" ? (
          <div className="grid gap-2">
            {words.map((w, i) => (
              <div key={i} className="flex gap-2">
                <input aria-label={t.en} placeholder={t.en} className={cn(input, "flex-1")} maxLength={60} value={w.en} onChange={(e) => setWords((ws) => ws.map((x, j) => (j === i ? { ...x, en: e.target.value } : x)))} />
                <input aria-label={t.tr} placeholder={t.tr} className={cn(input, "flex-1")} maxLength={80} value={w.tr} onChange={(e) => setWords((ws) => ws.map((x, j) => (j === i ? { ...x, tr: e.target.value } : x)))} />
                <Button variant="ghost" className="h-10 px-2" aria-label={t.remove} onClick={() => setWords((ws) => ws.filter((_, j) => j !== i))}>
                  <XIcon className="size-4" />
                </Button>
              </div>
            ))}
            {words.length < 60 && (
              <Button variant="outline" className="h-9 w-fit" onClick={() => setWords((ws) => [...ws, { en: "", tr: "" }])}>
                <PlusIcon className="size-4" />
                {t.addRow}
              </Button>
            )}
          </div>
        ) : (
          <div className="grid gap-3">
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => e.target.files?.[0] && void upload(e.target.files[0])} />
            <Button variant="outline" className="h-10 w-fit" disabled={busy} onClick={() => fileRef.current?.click()}>
              <ImageIcon className="size-4" />
              {busy ? t.uploading : pictureId ? t.replace : t.upload}
            </Button>
            {pictureId && (
              <>
                <p className="text-sm text-muted-foreground">{t.clickHint}</p>
                <div
                  className="relative w-full cursor-crosshair overflow-hidden rounded-2xl border"
                  onClick={(e) => {
                    if (labels.length >= 20) return;
                    const r = e.currentTarget.getBoundingClientRect();
                    const x = Math.round(((e.clientX - r.left) / r.width) * 1000) / 10;
                    const y = Math.round(((e.clientY - r.top) / r.height) * 1000) / 10;
                    setLabels((ls) => [...ls, { x, y, en: "", tr: "" }]);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- private picture from our API */}
                  <img src={pictureUrl(pictureId)} alt="" className="block w-full select-none" draggable={false} />
                  {labels.map((l, i) => (
                    <span
                      key={i}
                      className="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand text-xs font-bold text-white shadow ring-2 ring-white"
                      style={{ left: `${l.x}%`, top: `${l.y}%` }}
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
                <div className="grid gap-2">
                  {labels.map((l, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-bold text-white">{i + 1}</span>
                      <input aria-label={fill(t.point, { n: i + 1 })} placeholder={t.en} className={cn(input, "flex-1")} maxLength={60} value={l.en} onChange={(e) => setLabels((ls) => ls.map((x, j) => (j === i ? { ...x, en: e.target.value } : x)))} />
                      <input aria-label={t.tr} placeholder={t.tr} className={cn(input, "flex-1")} maxLength={80} value={l.tr ?? ""} onChange={(e) => setLabels((ls) => ls.map((x, j) => (j === i ? { ...x, tr: e.target.value } : x)))} />
                      <Button variant="ghost" className="h-10 px-2" aria-label={t.remove} onClick={() => setLabels((ls) => ls.filter((_, j) => j !== i))}>
                        <XIcon className="size-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={shared} onChange={(e) => setShared(e.target.checked)} className="size-4 accent-brand" />
          {t.shareIt}
        </label>
        {error && <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
        <div className="flex gap-2">
          <Button disabled={busy} onClick={() => void save()}>
            {t.save}
          </Button>
          <Button variant="ghost" onClick={onClose}>
            {t.cancel}
          </Button>
        </div>
      </div>
    </div>
  );
}

const A = {
  ru: { title: "Задания от преподавателя", open: "Открыть", best: "лучший: {score} из {total}", fresh: "новое" },
  kk: { title: "Мұғалімнің тапсырмалары", open: "Ашу", best: "ең жақсы: {total} ішінен {score}", fresh: "жаңа" },
};

/** Student: the sets tutors gave me (hidden when there are none). */
export function AssignedSets({ lang }: { lang: Locale }) {
  const a = A[lang];
  const [items, setItems] = useState<(StudySet & { bestScore: number | null; total: number | null })[]>([]);
  useEffect(() => {
    api<{ items: typeof items }>("/study-sets/assigned")
      .then((r) => setItems(r.items))
      .catch(() => undefined);
  }, []);
  if (items.length === 0) return null;
  return (
    <section className="mt-6">
      <h2 className="text-lg font-semibold">{a.title}</h2>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {items.map((s) => (
          <Link key={s.id} href={`${href(lang, "/app/lessons/practice")}?set=${s.id}`} className="flex items-center gap-3 rounded-2xl bg-background p-3 shadow-soft transition hover:shadow-md">
            {s.kind === "picture" && s.pictureId ? (
              // eslint-disable-next-line @next/next/no-img-element -- private picture from our API
              <img src={pictureUrl(s.pictureId)} alt="" className="size-12 shrink-0 rounded-xl object-cover" />
            ) : (
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft font-semibold text-brand-dark">Aa</span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block truncate font-medium">{s.title}</span>
              <span className="block text-xs text-muted-foreground">
                {setSize(lang, s)}
                {s.by && ` · ${s.by}`}
                {" · "}
                {s.bestScore === null ? a.fresh : fill(a.best, { score: s.bestScore, total: s.total ?? 0 })}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
