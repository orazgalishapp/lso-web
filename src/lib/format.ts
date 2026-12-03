/** 15000 → "15 000" (rounded to 10 ₸). */
export function formatTenge(value: number) {
  return new Intl.NumberFormat("ru-RU").format(Math.round(value / 10) * 10);
}
