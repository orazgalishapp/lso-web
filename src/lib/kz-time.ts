import type { Locale } from "@/i18n/config";

/**
 * Lesson times are in Kazakhstan time (one zone, UTC+5) whatever the browser's own zone is,
 * so the tutor's "18:00" is the student's "18:00".
 */
export const KZ_TZ = "Asia/Almaty";
const OFFSET_MS = 5 * 3_600_000;

/** Local (Kazakhstan) date "YYYY-MM-DD" of a moment. */
export const kzDate = (iso: string | number | Date) => new Date(new Date(iso).getTime() + OFFSET_MS).toISOString().slice(0, 10);

/** "YYYY-MM-DD" (Kazakhstan) at local midnight → ISO with offset. */
export const kzMidnight = (date: string) => `${date}T00:00:00+05:00`;

export const addDays = (date: string, n: number) => new Date(Date.parse(`${date}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

const intl = (lang: Locale) => (lang === "kk" ? "kk-KZ" : "ru-RU");

export const kzTime = (iso: string | Date, lang: Locale) =>
  new Date(iso).toLocaleTimeString(intl(lang), { timeZone: KZ_TZ, hour: "2-digit", minute: "2-digit" });

// Many browsers have no Kazakh month or weekday names and print "M12 14", so Kazakh dates are built here.
const KK_MONTHS = ["қаңтар", "ақпан", "наурыз", "сәуір", "мамыр", "маусым", "шілде", "тамыз", "қыркүйек", "қазан", "қараша", "желтоқсан"];
const KK_WEEKDAYS = ["жексенбі", "дүйсенбі", "сейсенбі", "сәрсенбі", "бейсенбі", "жұма", "сенбі"];
const KK_WEEKDAYS_SHORT = ["жс", "дс", "сс", "ср", "бс", "жм", "сб"];

function kkDay(iso: string | Date, opts: Intl.DateTimeFormatOptions) {
  // The Kazakhstan calendar day of this moment, read as a UTC date.
  const d = new Date(Date.parse(`${kzDate(iso)}T00:00:00Z`));
  const parts: string[] = [];
  if (opts.weekday) parts.push(`${(opts.weekday === "long" ? KK_WEEKDAYS : KK_WEEKDAYS_SHORT)[d.getUTCDay()]},`);
  if (opts.year) parts.push(`${d.getUTCFullYear()} ж.`);
  const numeric = opts.month === "numeric" || opts.month === "2-digit";
  if (numeric) parts.push(`${opts.day ? `${String(d.getUTCDate()).padStart(2, "0")}.` : ""}${String(d.getUTCMonth() + 1).padStart(2, "0")}`);
  else {
    if (opts.day) parts.push(String(d.getUTCDate()));
    if (opts.month) parts.push(KK_MONTHS[d.getUTCMonth()]!);
  }
  return parts.join(" ").replace(/,$/, "");
}

export const kzDay = (iso: string | Date, lang: Locale, opts: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long" }) =>
  lang === "kk" ? kkDay(iso, opts) : new Date(iso).toLocaleDateString(intl(lang), { timeZone: KZ_TZ, ...opts });

/** "сегодня, 18:00" / "завтра, 09:30" / "пт, 5 декабря, 18:00". */
export function kzWhen(iso: string, lang: Locale, now = Date.now()) {
  const d = kzDate(iso);
  const today = kzDate(now);
  const time = kzTime(iso, lang);
  if (d === today) return `${lang === "kk" ? "бүгін" : "сегодня"}, ${time}`;
  if (d === addDays(today, 1)) return `${lang === "kk" ? "ертең" : "завтра"}, ${time}`;
  return `${kzDay(iso, lang, { weekday: "short", day: "numeric", month: "long" })}, ${time}`;
}
