"use client";

import { bookingWord, WORDS, wordValue } from "./admin-text";
import { useCallback, useEffect, useState } from "react";
import { type Locale } from "@/i18n/config";
import { api } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzDay, kzTime } from "@/lib/kz-time";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** Admin tools added in API 0.18.0: complaints, data requests, consent history, read-only view, refunds, lesson cancel. */

export const AT = {
  ru: {
    complaints: "Жалобы",
    dataRequests: "Запросы данных",
    all: "Все",
    cStatus: { new: "новая", in_review: "на проверке", resolved: "решена", rejected: "отклонена" },
    cType: { lesson_not_held: "урок не состоялся", paid_no_lesson: "оплатил, урока не было", behaviour: "поведение", other: "другое" },
    from: "От",
    against: "На кого",
    lesson: "Урок",
    reply: "Ответ второй стороны",
    resolution: "Решение (увидят оба)",
    take: "Взять в работу",
    resolve: "Решить",
    reject: "Отклонить",
    kind: { export: "выгрузка", delete: "удаление" },
    rStatus: { scheduled: "запланировано", cancelled: "отменено", completed: "выполнено" },
    scheduledFor: "Когда",
    done: "Выполнено",
    cancelLesson: "Отменить урок",
    cancelLessonText: "Урок будет отменён. Оба получат письмо с причиной. Штрафа ни у кого не будет.",
    reason: "Причина",
    confirm: "Подтвердить",
    back: "Назад",
    consents: "История согласий",
    showConsents: "Показать согласия",
    granted: "дал(а)",
    withdrawn: "отозвал(а)",
    viewAs: "Посмотреть как пользователь",
    viewAsNote: "Только просмотр. Действовать от имени человека нельзя. Просмотр записан в журнал.",
    upcoming: "Будущие уроки",
    past: "Прошедшие уроки",
    notif: "Письма",
    on: "вкл",
    off: "выкл",
    deleteAcc: "Удалить аккаунт по просьбе",
    deleteText: "Человек попросил удалить аккаунт не через сайт. Аккаунт уйдёт на удаление через 30 дней, как будто он сделал это сам.",
    deleteReason: "Как попросил и как вы проверили, что это он",
    deleted: "Аккаунт будет удалён {date}.",
    docCheck: "Проверка документа",
    docNote: "Записываем только тип и 4 последних символа. Копию не храним.",
    docType: { id_card: "Удостоверение", passport: "Паспорт", residence_permit: "Вид на жительство" },
    last4: "4 последних символа",
    docSave: "Отметить проверенным",
    docDone: "Проверен: {type}, …{last4}",
    refund: "Вернуть деньги",
    refundSetText: "Уроки и пропуски вернутся пропорционально сумме. Деньги переведите сами — сайт их не отправляет.",
    refundText: "Период подписки сократится пропорционально. Деньги переведите сами — сайт их не отправляет.",
    refundAmount: "Сумма возврата, ₸",
    refundHint: { within_7_days: "В течение 7 дней — по оферте полный возврат.", after_7_days: "Прошло больше 7 дней." },
    refunded: "Возврат записан. Доступ теперь до {date}.",
    before: "было",
    after: "стало",
  },
  kk: {
    complaints: "Шағымдар",
    dataRequests: "Деректер сұраулары",
    all: "Барлығы",
    cStatus: { new: "жаңа", in_review: "тексерілуде", resolved: "шешілді", rejected: "қабылданбады" },
    cType: { lesson_not_held: "сабақ өтпеді", paid_no_lesson: "төледі, сабақ болмады", behaviour: "мінез-құлық", other: "басқа" },
    from: "Кімнен",
    against: "Кімге",
    lesson: "Сабақ",
    reply: "Екінші тараптың жауабы",
    resolution: "Шешім (екеуі де көреді)",
    take: "Жұмысқа алу",
    resolve: "Шешу",
    reject: "Қабылдамау",
    kind: { export: "жүктеп алу", delete: "өшіру" },
    rStatus: { scheduled: "жоспарланды", cancelled: "болдырылмады", completed: "орындалды" },
    scheduledFor: "Қашан",
    done: "Орындалды",
    cancelLesson: "Сабақты болдырмау",
    cancelLessonText: "Сабақ болдырылмайды. Екеуіне де себебі жазылған хат барады. Ешкімге айып салынбайды.",
    reason: "Себебі",
    confirm: "Растау",
    back: "Артқа",
    consents: "Келісімдер тарихы",
    showConsents: "Келісімдерді көрсету",
    granted: "берді",
    withdrawn: "кері алды",
    viewAs: "Пайдаланушы ретінде қарау",
    viewAsNote: "Тек қарау. Адамның атынан әрекет етуге болмайды. Қарау журналға жазылды.",
    upcoming: "Алдағы сабақтар",
    past: "Өткен сабақтар",
    notif: "Хаттар",
    on: "қосулы",
    off: "өшірулі",
    deleteAcc: "Өтініш бойынша аккаунтты өшіру",
    deleteText: "Адам аккаунтты сайттан тыс өшіруді сұрады. Аккаунт 30 күннен кейін өшіріледі, өзі өшіргендей.",
    deleteReason: "Қалай сұрады және бұл өзі екенін қалай тексердіңіз",
    deleted: "Аккаунт {date} өшіріледі.",
    docCheck: "Құжатты тексеру",
    docNote: "Тек түрін және соңғы 4 таңбасын жазамыз. Көшірмесін сақтамаймыз.",
    docType: { id_card: "Жеке куәлік", passport: "Төлқұжат", residence_permit: "Тұруға ықтиярхат" },
    last4: "Соңғы 4 таңба",
    docSave: "Тексерілді деп белгілеу",
    docDone: "Тексерілді: {type}, …{last4}",
    refund: "Ақшаны қайтару",
    refundSetText: "Сабақтар мен рұқсаттар сомаға пропорционалды қайтарылады. Ақшаны өзіңіз аударыңыз — сайт оны жібермейді.",
    refundText: "Жазылым мерзімі пропорционалды қысқарады. Ақшаны өзіңіз аударыңыз — сайт оны жібермейді.",
    refundAmount: "Қайтару сомасы, ₸",
    refundHint: { within_7_days: "7 күн ішінде — оферта бойынша толық қайтару.", after_7_days: "7 күннен көп өтті." },
    refunded: "Қайтару жазылды. Қолжетімділік енді {date} дейін.",
    before: "бұрын",
    after: "қазір",
  },
};
export type ATx = (typeof AT)["ru"];

type Person = { id: string; displayName: string };
type Complaint = {
  id: string;
  type: keyof ATx["cType"];
  text: string;
  status: keyof ATx["cStatus"];
  reply: string | null;
  resolution: string | null;
  createdAt: string;
  author: Person;
  against: Person;
  authorRole: "student" | "tutor";
  booking: { id: string; status: string; startsAt: string };
};
type DataRequest = { id: string; user: Person; kind: "export" | "delete"; status: keyof ATx["rStatus"]; scheduledFor: string | null; completedAt: string | null; createdAt: string };
type Consent = { kind: string; version: string; granted: boolean; source: string; ip: string | null; createdAt: string };
type ViewBooking = { id: string; status: string; startsAt: string; counterpart: Person };
type ViewAs = {
  user: { displayName: string; uiLang: string; status: string; roles: string[] };
  lessons: { upcoming: ViewBooking[]; past: ViewBooking[] };
  notificationSettings: Record<string, unknown>;
};

const when = (iso: string | null, lang: Locale) => (iso ? `${kzDay(iso, lang, { day: "numeric", month: "short" })}, ${kzTime(iso, lang)}` : "—");
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
const box = "rounded-3xl bg-background p-5 shadow-soft";
const input = "h-10 w-full rounded-xl border bg-background px-3 text-sm";

function Err({ error, lang }: { error: unknown; lang: Locale }) {
  return error ? <p className="rounded-2xl bg-destructive/10 p-3 text-sm text-destructive">{errorText(error, lang)}</p> : null;
}

function Chips<K extends string>({ value, options, onChange }: { value: K | ""; options: [K | "", string][]; onChange: (v: K | "") => void }) {
  return (
    <div className="mb-3 flex flex-wrap gap-1">
      {options.map(([k, label]) => (
        <button key={k || "all"} onClick={() => onChange(k)} className={cn("min-h-9 rounded-full px-3 text-sm", value === k ? "bg-brand text-white" : "bg-muted")}>
          {label}
        </button>
      ))}
    </div>
  );
}

/**
 * Every dangerous admin action goes through this: what will happen, a required reason when asked, then confirm.
 * `onConfirm` throws to keep the window open with the error.
 */
export function ConfirmAction({
  t,
  lang,
  title,
  text,
  reasonLabel,
  minReason = 3,
  danger = true,
  trigger,
  children,
  onConfirm,
}: {
  t: ATx;
  lang: Locale;
  title: string;
  text: string;
  reasonLabel?: string;
  minReason?: number;
  danger?: boolean;
  trigger: (open: () => void) => React.ReactNode;
  children?: React.ReactNode;
  onConfirm: (reason: string) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const ok = !reasonLabel || reason.trim().length >= minReason;
  async function go() {
    setBusy(true);
    setError(null);
    try {
      await onConfirm(reason.trim());
      setOpen(false);
      setReason("");
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      {trigger(() => setOpen(true))}
      <Dialog open={open} onOpenChange={(o) => !busy && setOpen(o)}>
        <DialogContent className="sm:max-w-md">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{text}</DialogDescription>
          {children}
          {reasonLabel && (
            <label className="grid gap-1 text-sm font-medium">
              {reasonLabel}
              <textarea className="min-h-20 rounded-xl border bg-background p-3 text-sm" maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} />
            </label>
          )}
          <Err error={error} lang={lang} />
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => setOpen(false)} disabled={busy}>
              {t.back}
            </Button>
            <Button variant={danger ? "destructive" : "default"} disabled={!ok || busy} onClick={go}>
              {t.confirm}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

// ---------------------------------------------------------------- complaints

export function ComplaintsTab({ t, lang, onOpen }: { t: ATx; lang: Locale; onOpen: (id: string) => void }) {
  const [status, setStatus] = useState<Complaint["status"] | "">("new");
  const [items, setItems] = useState<Complaint[] | null>(null);
  const [error, setError] = useState<unknown>(null);
  const load = useCallback(() => {
    api<{ items: Complaint[] }>(`/admin/complaints${status ? `?status=${status}` : ""}`).then((r) => {
      setError(null);
      setItems(r.items);
    }, setError);
  }, [status]);
  useEffect(load, [load]);
  return (
    <section className={box}>
      <Chips value={status} onChange={setStatus} options={[["", t.all], ...(Object.entries(t.cStatus) as [Complaint["status"], string][])]} />
      <Err error={error} lang={lang} />
      {items?.length === 0 && <p className="p-3 text-sm text-muted-foreground">{lang === "kk" ? "Мұндай шағым жоқ." : "Таких жалоб нет."}</p>}
      <ul className="grid gap-3">
        {items?.map((c) => (
          <ComplaintCard key={c.id} c={c} t={t} lang={lang} onOpen={onOpen} onChanged={load} />
        ))}
      </ul>
    </section>
  );
}

function ComplaintCard({ c, t, lang, onOpen, onChanged }: { c: Complaint; t: ATx; lang: Locale; onOpen: (id: string) => void; onChanged: () => void }) {
  const [resolution, setResolution] = useState(c.resolution ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  async function set(status: "in_review" | "resolved" | "rejected") {
    setBusy(true);
    setError(null);
    try {
      await api(`/admin/complaints/${c.id}/status`, { body: { status, ...(resolution.trim() ? { resolution: resolution.trim() } : {}) } });
      onChanged();
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }
  const open = c.status === "new" || c.status === "in_review";
  const person = (p: Person) => (
    <button className="font-medium text-brand hover:underline" onClick={() => onOpen(p.id)}>
      {p.displayName}
    </button>
  );
  return (
    <li className="rounded-2xl border p-4 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium">{t.cStatus[c.status]}</span>
        <span className="font-semibold">{t.cType[c.type] ?? c.type}</span>
        <span className="text-muted-foreground">{when(c.createdAt, lang)}</span>
      </div>
      <p className="mt-2">
        {t.from}: {person(c.author)} · {t.against}: {person(c.against)} · {t.lesson}: {when(c.booking.startsAt, lang)} ({bookingWord(c.booking.status, lang)})
      </p>
      <p className="mt-2 rounded-xl bg-muted p-3 whitespace-pre-wrap">{c.text}</p>
      {c.reply && (
        <p className="mt-2 text-muted-foreground">
          <b>{t.reply}:</b> {c.reply}
        </p>
      )}
      {open ? (
        <div className="mt-3 grid gap-2">
          <label className="grid gap-1 font-medium">
            {t.resolution}
            <textarea className="min-h-16 rounded-xl border bg-background p-3" maxLength={2000} value={resolution} onChange={(e) => setResolution(e.target.value)} />
          </label>
          <div className="flex flex-wrap gap-2">
            {c.status === "new" && (
              <Button variant="outline" disabled={busy} onClick={() => set("in_review")}>
                {t.take}
              </Button>
            )}
            <ConfirmAction t={t} lang={lang} danger={false} title={t.resolve} text={resolution || "—"} onConfirm={() => set("resolved")} trigger={(o) => <Button disabled={busy || !resolution.trim()} onClick={o}>{t.resolve}</Button>} />
            <ConfirmAction t={t} lang={lang} title={t.reject} text={resolution || "—"} onConfirm={() => set("rejected")} trigger={(o) => <Button variant="outline" disabled={busy || !resolution.trim()} onClick={o}>{t.reject}</Button>} />
          </div>
        </div>
      ) : (
        c.resolution && (
          <p className="mt-2">
            <b>{t.resolution}:</b> {c.resolution}
          </p>
        )
      )}
      <Err error={error} lang={lang} />
    </li>
  );
}

// ---------------------------------------------------------------- data requests

export function DataRequestsTab({ t, lang, onOpen }: { t: ATx; lang: Locale; onOpen: (id: string) => void }) {
  const [kind, setKind] = useState<DataRequest["kind"] | "">("");
  const [items, setItems] = useState<DataRequest[] | null>(null);
  const [error, setError] = useState<unknown>(null);
  useEffect(() => {
    api<{ items: DataRequest[] }>(`/admin/data-requests${kind ? `?kind=${kind}` : ""}`).then((r) => setItems(r.items), setError);
  }, [kind]);
  return (
    <section className={box}>
      <Chips value={kind} onChange={setKind} options={[["", t.all], ...(Object.entries(t.kind) as [DataRequest["kind"], string][])]} />
      <Err error={error} lang={lang} />
      {items?.length === 0 && <p className="p-3 text-sm text-muted-foreground">{lang === "kk" ? "Сұрау жоқ: ешкім деректерін жүктеуді немесе жоюды сұраған жоқ." : "Запросов нет: никто не просил выгрузить или удалить данные."}</p>}
      <ul className="divide-y text-sm">
        {items?.map((r) => (
          <li key={r.id} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2">
            <span className="text-muted-foreground">{when(r.createdAt, lang)}</span>
            <button className="font-medium text-brand hover:underline" onClick={() => onOpen(r.user.id)}>
              {r.user.displayName}
            </button>
            <span>{t.kind[r.kind]}</span>
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs">{t.rStatus[r.status]}</span>
            {r.scheduledFor && r.status === "scheduled" && (
              <span>
                {t.scheduledFor}: {when(r.scheduledFor, lang)}
              </span>
            )}
            {r.completedAt && (
              <span>
                {t.done}: {when(r.completedAt, lang)}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------- one person: extra blocks

export function ConsentHistory({ id, t, lang }: { id: string; t: ATx; lang: Locale }) {
  const [items, setItems] = useState<Consent[] | null>(null);
  const [error, setError] = useState<unknown>(null);
  return (
    <section className={box}>
      <h3 className="mb-2 font-semibold">{t.consents}</h3>
      {/* Opening the history is logged, so it loads on request only. */}
      {!items && (
        <Button variant="outline" onClick={() => api<{ items: Consent[] }>(`/admin/users/${id}/consents`).then((r) => setItems(r.items), setError)}>
          {t.showConsents}
        </Button>
      )}
      <Err error={error} lang={lang} />
      {items && (
        <ul className="divide-y text-sm">
          {items.length === 0 && <li className="py-2 text-muted-foreground">—</li>}
          {items.map((c, i) => (
            <li key={i} className="flex flex-wrap gap-x-3 py-1.5">
              <span className="text-muted-foreground">{when(c.createdAt, lang)}</span>
              <span className="font-mono text-xs">{c.kind}</span>
              <span>v{c.version}</span>
              <span className={c.granted ? "text-success" : "text-destructive"}>{c.granted ? t.granted : t.withdrawn}</span>
              <span className="text-muted-foreground">{c.source}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function ViewAsBlock({ id, t, lang }: { id: string; t: ATx; lang: Locale }) {
  const [v, setV] = useState<ViewAs | null>(null);
  const [error, setError] = useState<unknown>(null);
  const list = (title: string, items: ViewBooking[]) => (
    <div>
      <p className="mt-2 font-medium">{title}</p>
      {items.length === 0 ? (
        <p className="text-muted-foreground">—</p>
      ) : (
        <ul className="grid gap-0.5">
          {items.map((b) => (
            <li key={b.id}>
              {when(b.startsAt, lang)} · {b.counterpart.displayName} · {bookingWord(b.status, lang)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
  return (
    <section className={box}>
      {!v ? (
        <Button variant="outline" onClick={() => api<ViewAs>(`/admin/users/${id}/view`).then(setV, setError)}>
          {t.viewAs}
        </Button>
      ) : (
        <div className="rounded-2xl border-2 border-dashed border-amber-500 p-4 text-sm" aria-label={t.viewAs}>
          <p className="rounded-lg bg-amber-100 px-3 py-2 font-semibold text-amber-900">👁 {t.viewAs} — {t.viewAsNote}</p>
          <p className="mt-3">
            <b>{v.user.displayName}</b> · {wordValue(v.user.roles, lang)} · {v.user.uiLang} · {wordValue(v.user.status, lang)}
          </p>
          {list(t.upcoming, v.lessons.upcoming)}
          {list(t.past, v.lessons.past)}
          <p className="mt-2 font-medium">{t.notif}</p>
          <p className="text-muted-foreground">
            {Object.entries(v.notificationSettings)
              .filter(([, val]) => typeof val === "boolean")
              .map(([k, val]) => `${k}: ${val ? t.on : t.off}`)
              .join(" · ")}
          </p>
        </div>
      )}
      <Err error={error} lang={lang} />
    </section>
  );
}

export function DeleteOnRequest({ id, t, lang, onDone }: { id: string; t: ATx; lang: Locale; onDone: (text: string) => void }) {
  return (
    <ConfirmAction
      t={t}
      lang={lang}
      title={t.deleteAcc}
      text={t.deleteText}
      reasonLabel={t.deleteReason}
      minReason={5}
      onConfirm={async (reason) => {
        const r = await api<{ scheduledAt: string }>(`/admin/users/${id}/delete`, { body: { reason } });
        onDone(fill(t.deleted, { date: when(r.scheduledAt, lang) }));
      }}
      trigger={(o) => (
        <button className={cn(buttonVariants({ variant: "outline" }), "h-8 text-xs text-destructive")} onClick={o}>
          {t.deleteAcc}
        </button>
      )}
    />
  );
}

type DocCheck = { documentType: keyof ATx["docType"]; last4: string; checkedAt: string | null } | null | undefined;

export function DocumentCheck({ id, check, t, lang, onDone }: { id: string; check: DocCheck; t: ATx; lang: Locale; onDone: (detail: unknown) => void }) {
  const [type, setType] = useState<keyof ATx["docType"]>("id_card");
  const [last4, setLast4] = useState("");
  return (
    <div className="mt-4 rounded-2xl border p-3 text-sm">
      <p className="font-medium">{t.docCheck}</p>
      {check && <p className="mt-1 text-success">{fill(t.docDone, { type: t.docType[check.documentType], last4: check.last4 })} · {when(check.checkedAt, lang)}</p>}
      <p className="mt-1 text-xs text-muted-foreground">{t.docNote}</p>
      <div className="mt-2 flex flex-wrap items-end gap-2">
        <select className={cn(input, "w-auto")} value={type} onChange={(e) => setType(e.target.value as keyof ATx["docType"])} aria-label={t.docCheck}>
          {(Object.keys(t.docType) as (keyof ATx["docType"])[]).map((k) => (
            <option key={k} value={k}>
              {t.docType[k]}
            </option>
          ))}
        </select>
        <input className={cn(input, "w-28")} aria-label={t.last4} placeholder={t.last4} maxLength={4} value={last4} onChange={(e) => setLast4(e.target.value.replace(/[^0-9A-Za-z]/g, ""))} />
        <ConfirmAction
          t={t}
          lang={lang}
          danger={false}
          title={t.docSave}
          text={`${t.docType[type]}, …${last4}`}
          onConfirm={async () => onDone(await api(`/admin/tutors/${id}/document-check`, { body: { documentType: type, last4 } }))}
          trigger={(o) => (
            <Button variant="outline" className="h-10" disabled={last4.length !== 4} onClick={o}>
              {t.docSave}
            </Button>
          )}
        />
      </div>
    </div>
  );
}

export function RefundButton({ path, paymentId, amountKzt, t, lang, onDone, set }: { set?: boolean; path: string; paymentId: string; amountKzt: number; t: ATx; lang: Locale; onDone: (text: string) => void }) {
  const [amount, setAmount] = useState(String(amountKzt));
  return (
    <ConfirmAction
      t={t}
      lang={lang}
      title={t.refund}
      text={set ? t.refundSetText : t.refundText}
      reasonLabel={t.reason}
      onConfirm={async (reason) => {
        const r = await api<{ paidUntil: string; hint: keyof ATx["refundHint"] }>(`${path}/${paymentId}/refund`, { body: { amountKzt: Number(amount), reason } });
        onDone(`${fill(t.refunded, { date: when(r.paidUntil, lang) })} ${t.refundHint[r.hint] ?? ""}`);
      }}
      trigger={(o) => (
        <button className="ml-2 text-xs font-medium text-destructive hover:underline" onClick={o}>
          {t.refund}
        </button>
      )}
    >
      <label className="grid gap-1 text-sm font-medium">
        {t.refundAmount}
        <input className={input} inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} />
      </label>
    </ConfirmAction>
  );
}

export function CancelLessonButton({ bookingId, t, lang, onDone }: { bookingId: string; t: ATx; lang: Locale; onDone: () => void }) {
  return (
    <ConfirmAction
      t={t}
      lang={lang}
      title={t.cancelLesson}
      text={t.cancelLessonText}
      reasonLabel={t.reason}
      onConfirm={async (reason) => {
        await api(`/admin/bookings/${bookingId}/cancel`, { body: { reason } });
        onDone();
      }}
      trigger={(o) => (
        <button className="text-xs font-medium text-destructive hover:underline" onClick={o}>
          {t.cancelLesson}
        </button>
      )}
    />
  );
}

/** Audit details: «было → стало» when the entry has before/after, the rest as short key: value. */
export function AuditDetails({ details, t, lang }: { details: Record<string, unknown> | null; t: ATx; lang: Locale }) {
  if (!details) return null;
  const { before, after, ...rest } = details as { before?: unknown; after?: unknown } & Record<string, unknown>;
  const pairs = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : typeof v === "boolean" ? { hidden: v } : {});
  const [b, a] = [pairs(before), pairs(after)];
  const keys = [...new Set([...Object.keys(b), ...Object.keys(a)])];
  const name = (k: string) => WORDS[lang].field[k] ?? k;
  return (
    <div className="grid gap-0.5 text-sm">
      {keys.map((k) => (
        <span key={k}>
          {name(k)}: <span className="text-muted-foreground">{wordValue(b[k], lang, k)}</span> → <b className="font-medium">{wordValue(a[k], lang, k)}</b>
        </span>
      ))}
      {Object.entries(rest)
        // Ids and inner settings say nothing to a person; what is already in «was → became» is not repeated.
        .filter(([k, v]) => k in WORDS[lang].field && !keys.includes(k) && v != null)
        .map(([k, v]) => (
          <span key={k} className="max-w-80 truncate text-muted-foreground">
            {name(k)}: {wordValue(v, lang, k)}
          </span>
        ))}
      <span className="sr-only">
        {t.before} / {t.after}
      </span>
    </div>
  );
}
