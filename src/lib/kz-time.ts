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

export const kzDay = (iso: string | Date, lang: Locale, opts: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long" }) =>
  new Date(iso).toLocaleDateString(intl(lang), { timeZone: KZ_TZ, ...opts });

/** "сегодня, 18:00" / "завтра, 09:30" / "пт, 5 декабря, 18:00". */
export function kzWhen(iso: string, lang: Locale, now = Date.now()) {
  const d = kzDate(iso);
  const today = kzDate(now);
  const time = kzTime(iso, lang);
  if (d === today) return `${lang === "kk" ? "бүгін" : "сегодня"}, ${time}`;
  if (d === addDays(today, 1)) return `${lang === "kk" ? "ертең" : "завтра"}, ${time}`;
  return `${kzDay(iso, lang, { weekday: "short", day: "numeric", month: "long" })}, ${time}`;
}
