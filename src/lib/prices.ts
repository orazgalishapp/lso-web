/**
 * The tutor's UiLearn subscription. The API keeps it in config (`tutorSubscription.priceKzt`) but `GET /v1/tariffs`
 * does not list the `teacher` tariff yet, so the public pages read it from here (one place to change).
 */
export const TUTOR_SUBSCRIPTION_KZT = 14_673;

/** Whole tenge with spaces: 14 673 ₸ (no rounding). */
export const tenge = (n: number) => `${new Intl.NumberFormat("ru-RU").format(n).replace(/\s/g, " ")} ₸`;
